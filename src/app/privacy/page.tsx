import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} handles information sent through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-night pb-24 pt-40">
      <div className="wrap max-w-3xl">
        <h1 className="display-lg">Privacy</h1>
        <div className="mt-10 grid gap-6 text-muted [&_h2]:mt-4 [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-normal [&_h2]:text-frost [&_h2]:[font-stretch:100%]">
          <p>This page explains what happens to the information you send us through this website.</p>
          <h2>What we collect</h2>
          <p>
            When you fill in a form we receive what you type: usually your name, phone number, email, vehicle details,
            location and message. Job applications may also include work history and a resume.
          </p>
          <h2>How we use it</h2>
          <p>
            We use it only to respond to you: to dispatch help, answer your question, or review your application. We
            don&apos;t sell your information.
          </p>
          <h2>How it&apos;s sent</h2>
          <p>Form submissions are delivered to our business email inbox. We keep them only as long as we need them.</p>
          <h2>Third-party services</h2>
          <p>Our contact page shows a Google Map, and some photos load from Unsplash. Those services have their own privacy policies.</p>
          <h2>Questions</h2>
          <p>
            Email <a className="text-electric underline" href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
            <a className="text-electric underline" href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
