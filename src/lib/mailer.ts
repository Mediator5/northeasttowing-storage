import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

export function getTransporter() {
  if (transporter) return transporter;
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  // Google shows App Passwords in groups of four ("abcd efgh ijkl mnop"); remove the spaces.
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");
  if (!host || !user || !pass) {
    throw new Error("Email is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS in .env.local.");
  }
  const port = Number(process.env.SMTP_PORT?.trim() || 465);
  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  return transporter;
}

export const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function renderTable(title: string, rows: [string, string][], footer?: string) {
  const body = rows
    .filter(([, v]) => v && v.trim())
    .map(
      ([k, v]) => `<tr>
  <td style="padding:10px 14px;border-bottom:1px solid #e3e9f2;color:#5b6b82;font:600 13px Arial,sans-serif;vertical-align:top;width:180px">${esc(k)}</td>
  <td style="padding:10px 14px;border-bottom:1px solid #e3e9f2;color:#0d1424;font:15px Arial,sans-serif;white-space:pre-wrap">${esc(v)}</td>
</tr>`,
    )
    .join("");
  return `<div style="background:#eef4fb;padding:24px">
  <table role="presentation" style="max-width:640px;margin:0 auto;background:#fff;border-radius:8px;border-collapse:collapse;width:100%;overflow:hidden">
    <tr><td colspan="2" style="background:#080b13;padding:18px 14px;color:#a8dcff;font:800 18px Arial,sans-serif">${esc(title)}</td></tr>
    ${body}
    ${footer ? `<tr><td colspan="2" style="padding:14px;color:#5b6b82;font:12px Arial,sans-serif">${esc(footer)}</td></tr>` : ""}
  </table>
</div>`;
}

export function renderText(rows: [string, string][]) {
  return rows
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}
