"use client";

import { Send } from "lucide-react";
import { FormError, Honeypot, Input, Select, SentPanel, SubmitButton, Textarea } from "./FormParts";
import { useFormSubmit } from "./useFormSubmit";

export default function ContactForm() {
  const { status, error, invalid, onSubmit, reset } = useFormSubmit("contact");

  if (status === "sent")
    return <SentPanel title="Message sent." text="Thanks for writing. We reply to email messages as soon as we can." onReset={reset} />;

  return (
    <form onSubmit={onSubmit} className="relative grid gap-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          name="topic"
          label="Topic"
          options={["General question", "Business or fleet account", "Dealership or shop transport", "Billing", "Something else"]}
          className="sm:col-span-2"
          invalid={invalid}
        />
        <Input name="name" label="Name" required autoComplete="name" invalid={invalid} />
        <Input name="email" label="Email" type="email" required autoComplete="email" invalid={invalid} />
        <Input name="phone" label="Phone" type="tel" autoComplete="tel" invalid={invalid} />
        <Input name="company" label="Company" autoComplete="organization" invalid={invalid} />
        <Textarea name="message" label="Message" required invalid={invalid} className="sm:col-span-2" />
      </div>
      <FormError status={status} error={error} />
      <SubmitButton status={status}>
        <Send className="size-4" aria-hidden /> Send message
      </SubmitButton>
    </form>
  );
}
