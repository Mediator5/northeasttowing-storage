import { NextResponse } from "next/server";
import { getTransporter, renderTable, renderText } from "@/lib/mailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type FormKind = "tow-request" | "quick-request" | "contact" | "storage-pickup" | "careers";

const LABELS: Record<FormKind, string> = {
  "tow-request": "New tow / roadside request",
  "quick-request": "Quick tow request (homepage)",
  contact: "New website message",
  "storage-pickup": "Storage pickup question",
  careers: "New job application",
};

// Which fields each form sends, in the order they appear in the email.
const FIELDS: Record<FormKind, [key: string, label: string][]> = {
  "tow-request": [
    ["service", "Service needed"],
    ["name", "Name"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["location", "Pickup location"],
    ["destination", "Drop-off destination"],
    ["vehicle", "Vehicle"],
    ["notes", "What happened"],
  ],
  "quick-request": [
    ["service", "Service needed"],
    ["phone", "Phone"],
    ["location", "Pickup location"],
  ],
  contact: [
    ["topic", "Topic"],
    ["name", "Name"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["company", "Company"],
    ["message", "Message"],
  ],
  "storage-pickup": [
    ["name", "Name"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["vehicle", "Vehicle (year, make, model, color)"],
    ["plate", "Plate or VIN"],
    ["message", "Question"],
  ],
  careers: [
    ["position", "Position"],
    ["name", "Full name"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["cityState", "City and state"],
    ["startDate", "Earliest start date"],
    ["employment", "Employment preference"],
    ["license", "Driver's license"],
    ["availability", "Availability"],
    ["history", "Relevant work history"],
  ],
};

const REQUIRED: Record<FormKind, string[]> = {
  "tow-request": ["name", "phone", "location", "service"],
  "quick-request": ["phone", "location"],
  contact: ["name", "email", "message"],
  "storage-pickup": ["name", "phone", "vehicle"],
  careers: ["position", "name", "phone", "email"],
};

const MAX_FILE = 5 * 1024 * 1024;
const ALLOWED_FILE = /\.(pdf|doc|docx|txt|rtf)$/i;

// Light in-memory rate limit: 6 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

/**
 * Self-check: open /api/send in a browser to see whether email is set up.
 * Shows only which settings exist and whether Gmail accepted the login. No values, no email sent.
 */
export async function GET() {
  const names = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_TO", "MAIL_FROM"] as const;
  const settings = Object.fromEntries(names.map((n) => [n, Boolean(process.env[n]?.trim())]));
  let smtp: string;
  try {
    await getTransporter().verify();
    smtp = "OK: the mail server accepted the login. Forms can send email.";
  } catch (err) {
    smtp = `FAILED: ${explain(err)}`;
  }
  return NextResponse.json({ settings, smtp, deliversTo: process.env.MAIL_TO || site.email });
}

function explain(err: unknown) {
  const e = err as { code?: string; responseCode?: number; message?: string };
  const msg = e?.message || String(err);
  if (/not configured/i.test(msg)) return msg;
  if (e?.code === "EAUTH" || e?.responseCode === 535)
    return "Gmail rejected the username or password. SMTP_PASS must be a 16-character Google App Password (not your normal Gmail password), created on the same account as SMTP_USER.";
  if (e?.code === "ETIMEDOUT" || e?.code === "ECONNECTION" || e?.code === "ESOCKET")
    return `Couldn't reach ${process.env.SMTP_HOST}:${process.env.SMTP_PORT || 465}. Check SMTP_HOST and use port 465 (or 587). (${msg})`;
  return msg;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { ok: false, error: `Too many messages in a short time. Please call ${site.phone} instead.` },
      { status: 429 },
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "The form couldn't be read. Refresh the page and try again." }, { status: 400 });
  }

  const kind = String(form.get("formType") || "") as FormKind;
  if (!(kind in FIELDS)) {
    return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  }

  // Spam traps: hidden field must be empty, and the form must take longer than a bot would.
  const trap = String(form.get("website") || "");
  const started = Number(form.get("startedAt") || 0);
  if (trap || (started && Date.now() - started < 800)) {
    return NextResponse.json({ ok: true });
  }

  const value = (k: string) => String(form.get(k) || "").trim().slice(0, 4000);
  const missing = REQUIRED[kind].filter((k) => !value(k));
  if (missing.length) {
    return NextResponse.json({ ok: false, error: "Please fill in the required fields.", fields: missing }, { status: 400 });
  }
  const email = value("email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "That email address doesn't look right.", fields: ["email"] }, { status: 400 });
  }

  const rows: [string, string][] = FIELDS[kind].map(([k, label]) => [label, value(k)]);
  rows.push(["Page", value("page")]);
  rows.push(["Submitted", new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }) + " (Houston time)"]);

  const attachments: { filename: string; content: Buffer }[] = [];
  const file = form.get("resume");
  if (file && typeof file === "object" && "arrayBuffer" in file && file.size > 0) {
    if (file.size > MAX_FILE) {
      return NextResponse.json({ ok: false, error: "Resume must be 5 MB or smaller.", fields: ["resume"] }, { status: 400 });
    }
    if (!ALLOWED_FILE.test(file.name)) {
      return NextResponse.json({ ok: false, error: "Resume must be a PDF, Word or text file.", fields: ["resume"] }, { status: 400 });
    }
    attachments.push({ filename: file.name, content: Buffer.from(await file.arrayBuffer()) });
  }

  const to =
    kind === "careers" ? process.env.CAREERS_MAIL_TO || process.env.MAIL_TO || site.email : process.env.MAIL_TO || site.email;
  const from = process.env.MAIL_FROM || `Northeast Towing Website <${process.env.SMTP_USER}>`;
  const who = value("name") || value("phone");
  const urgent = kind === "tow-request" || kind === "quick-request";
  const subject = `${urgent ? "[TOW REQUEST] " : ""}${LABELS[kind]}${who ? ` — ${who}` : ""}`;

  try {
    const t = getTransporter();
    await t.sendMail({
      from,
      to,
      replyTo: email || undefined,
      subject,
      text: `${LABELS[kind]}\n\n${renderText(rows)}`,
      html: renderTable(LABELS[kind], rows, "Sent from the contact forms on northeasttowing-storage.com"),
      attachments,
      priority: urgent ? "high" : "normal",
    });

    if (email && process.env.SEND_CONFIRMATION !== "false") {
      const firstName = value("name").split(" ")[0];
      await t
        .sendMail({
          from,
          to: email,
          replyTo: site.email,
          subject:
            kind === "careers"
              ? "We received your application — Northeast Towing & Storage"
              : "We received your message — Northeast Towing & Storage",
          text: `Hi${firstName ? " " + firstName : ""},\n\nThanks for reaching out to Northeast Towing & Storage. Your ${
            kind === "careers" ? "application" : "message"
          } reached our team and we'll be in touch soon.\n\n${
            urgent ? `If you're stranded right now, call us at ${site.phone} for the fastest help.\n\n` : ""
          }Northeast Towing & Storage, LLC\n${site.address.street}, ${site.address.city}, ${site.address.region} ${
            site.address.postal
          }\n${site.phone}`,
        })
        .catch(() => undefined);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[send] email failed:", explain(err), err);
    return NextResponse.json(
      { ok: false, error: `Your message didn't send. Please call ${site.phone} or email ${site.email}.` },
      { status: 500 },
    );
  }
}
