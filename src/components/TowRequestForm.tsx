"use client";

import { Truck } from "lucide-react";
import { FormError, Honeypot, Input, Select, SentPanel, SubmitButton, Textarea } from "./FormParts";
import { useFormSubmit } from "./useFormSubmit";

export const SERVICE_OPTIONS = [
  "Towing — breakdown",
  "Towing — after a collision",
  "Flatbed transport",
  "Jump start",
  "Flat tire help",
  "Lockout",
  "Fuel delivery",
  "Not sure — need advice",
];

export default function TowRequestForm({ defaultService }: { defaultService?: string }) {
  const { status, error, invalid, onSubmit, reset } = useFormSubmit("tow-request");

  if (status === "sent")
    return (
      <SentPanel
        urgent
        title="Request received."
        text="Our team has your details and will call you back shortly at the number you gave."
        onReset={reset}
      />
    );

  return (
    <form onSubmit={onSubmit} className="relative grid gap-5" noValidate={false}>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          name="service"
          label="What do you need?"
          required
          options={SERVICE_OPTIONS}
          defaultValue={defaultService}
          invalid={invalid}
          className="sm:col-span-2"
        />
        <Input name="name" label="Your name" required autoComplete="name" invalid={invalid} />
        <Input name="phone" label="Phone" type="tel" required autoComplete="tel" inputMode="tel" invalid={invalid} />
        <Input
          name="location"
          label="Where is the vehicle?"
          required
          placeholder="Street address, cross street or highway exit"
          invalid={invalid}
          className="sm:col-span-2"
        />
        <Input name="vehicle" label="Vehicle" placeholder="2018 Honda Accord, silver" invalid={invalid} />
        <Input name="destination" label="Take it to" placeholder="Home, shop name or our yard" invalid={invalid} />
        <Input name="email" label="Email" type="email" autoComplete="email" invalid={invalid} className="sm:col-span-2" />
        <Textarea name="notes" label="What happened?" placeholder="Won't start, flat tire, accident, keys locked inside…" invalid={invalid} className="sm:col-span-2" />
      </div>
      <FormError status={status} error={error} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton status={status} className="btn-beacon">
          <Truck className="size-4" aria-hidden /> Send tow request
        </SubmitButton>
        <p className="text-sm opacity-70">For the fastest help, call while you fill this in.</p>
      </div>
    </form>
  );
}
