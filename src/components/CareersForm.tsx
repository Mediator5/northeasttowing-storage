"use client";

import { Paperclip, Send } from "lucide-react";
import { useId, useState } from "react";
import { FormError, Honeypot, Input, Select, SentPanel, SubmitButton, Textarea } from "./FormParts";
import { useFormSubmit } from "./useFormSubmit";

export default function CareersForm() {
  const { status, error, invalid, onSubmit, reset } = useFormSubmit("careers");
  const [fileName, setFileName] = useState("");
  const fileId = `f-resume-${useId().replace(/:/g, "")}`;

  if (status === "sent")
    return (
      <SentPanel
        title="Application sent."
        text="Thanks for applying. If your experience is a fit, we'll call you to set up a conversation."
        onReset={() => {
          setFileName("");
          reset();
        }}
      />
    );

  return (
    <form onSubmit={onSubmit} className="relative grid gap-5" encType="multipart/form-data">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Select name="position" label="Position" required placeholder="Choose a role" options={["Tow Truck Driver", "Towing Dispatcher"]} invalid={invalid} className="sm:col-span-2" />
        <Input name="name" label="Full name" required autoComplete="name" invalid={invalid} />
        <Input name="phone" label="Phone" type="tel" required autoComplete="tel" invalid={invalid} />
        <Input name="email" label="Email" type="email" required autoComplete="email" invalid={invalid} />
        <Input name="cityState" label="City and state" autoComplete="address-level2" invalid={invalid} />
        <Input name="startDate" label="Earliest start date" type="date" invalid={invalid} />
        <Select name="employment" label="Employment preference" options={["Full-time", "Part-time", "Either"]} invalid={invalid} />
        <Select
          name="license"
          label="Driver's license"
          options={["Texas Class C", "Texas CDL (Class A or B)", "Texas tow operator license (TDLR)", "Other / out of state"]}
          invalid={invalid}
          className="sm:col-span-2"
        />
        <Textarea name="availability" label="Availability, including nights, weekends and on-call shifts" invalid={invalid} className="sm:col-span-2" rows={3} />
        <Textarea
          name="history"
          label="Relevant work history"
          hint="Include employer, job title, dates and duties."
          invalid={invalid}
          className="sm:col-span-2"
        />
        <div className="field sm:col-span-2">
          <span className="text-[0.9rem] font-semibold text-muted">
            Resume <span className="font-normal opacity-70">(optional, PDF or Word up to 5 MB)</span>
          </span>
          <label
            htmlFor={fileId}
            className="flex min-h-16 cursor-pointer items-center gap-3 rounded-[5px] border border-dashed border-line px-4 py-3 transition-colors hover:border-electric"
          >
            <Paperclip className="size-5 text-electric" aria-hidden />
            <span className={fileName ? "text-frost" : "text-muted"}>{fileName || "Attach your resume"}</span>
          </label>
          <input
            id={fileId}
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx,.txt,.rtf"
            className="sr-only"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          />
        </div>
      </div>
      <p className="rounded-[5px] border border-line bg-night/60 p-4 text-sm text-muted">
        Please don&apos;t include Social Security numbers, ID images or emergency contacts here. We collect those securely
        during onboarding after hire.
      </p>
      <FormError status={status} error={error} />
      <SubmitButton status={status}>
        <Send className="size-4" aria-hidden /> Submit application
      </SubmitButton>
    </form>
  );
}
