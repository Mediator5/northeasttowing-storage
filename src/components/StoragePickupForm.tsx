"use client";

import { Send } from "lucide-react";
import { FormError, Honeypot, Input, SentPanel, SubmitButton, Textarea } from "./FormParts";
import { useFormSubmit } from "./useFormSubmit";

export default function StoragePickupForm() {
  const { status, error, invalid, onSubmit, reset } = useFormSubmit("storage-pickup");

  if (status === "sent")
    return (
      <SentPanel
        title="Question sent."
        text="We'll check the yard and get back to you with your vehicle's status and what to bring."
        onReset={reset}
      />
    );

  return (
    <form onSubmit={onSubmit} className="relative grid gap-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input name="name" label="Name" required autoComplete="name" invalid={invalid} />
        <Input name="phone" label="Phone" type="tel" required autoComplete="tel" invalid={invalid} />
        <Input name="vehicle" label="Vehicle" required placeholder="Year, make, model, color" invalid={invalid} />
        <Input name="plate" label="Plate or VIN" invalid={invalid} />
        <Input name="email" label="Email" type="email" autoComplete="email" invalid={invalid} className="sm:col-span-2" />
        <Textarea name="message" label="Your question" invalid={invalid} className="sm:col-span-2" placeholder="When can I pick it up? Can my brother collect it?" />
      </div>
      <FormError status={status} error={error} />
      <SubmitButton status={status} className="btn-ink">
        <Send className="size-4" aria-hidden /> Ask about my vehicle
      </SubmitButton>
    </form>
  );
}
