"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Loader2, Phone } from "lucide-react";
import { useId, type ReactNode } from "react";
import { site } from "@/lib/site";
import type { Status } from "./useFormSubmit";

type FieldProps = {
  name: string;
  label: string;
  required?: boolean;
  invalid?: string[];
  hint?: string;
  className?: string;
};

export function Input({
  name,
  label,
  required,
  invalid = [],
  hint,
  className = "",
  ...rest
}: FieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}-${useId().replace(/:/g, "")}`;
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="text-beacon"> *</span> : <span className="font-normal opacity-70"> (optional)</span>}
      </label>
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={invalid.includes(name) || undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="field-input"
        {...rest}
      />
      {hint && (
        <p id={`${id}-hint`} className="text-sm opacity-70">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Textarea({
  name,
  label,
  required,
  invalid = [],
  hint,
  className = "",
  ...rest
}: FieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `f-${name}-${useId().replace(/:/g, "")}`;
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="text-beacon"> *</span> : <span className="font-normal opacity-70"> (optional)</span>}
      </label>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={4}
        aria-invalid={invalid.includes(name) || undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="field-input min-h-28 resize-y"
        {...rest}
      />
      {hint && (
        <p id={`${id}-hint`} className="text-sm opacity-70">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Select({
  name,
  label,
  required,
  invalid = [],
  options,
  placeholder,
  className = "",
  defaultValue,
}: FieldProps & { options: string[]; placeholder?: string; defaultValue?: string }) {
  const id = `f-${name}-${useId().replace(/:/g, "")}`;
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="text-beacon"> *</span> : <span className="font-normal opacity-70"> (optional)</span>}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        aria-invalid={invalid.includes(name) || undefined}
        className="field-input"
      >
        <option value="" disabled>
          {placeholder ?? "Select one"}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ status, children, className = "btn-primary" }: { status: Status; children: ReactNode; className?: string }) {
  return (
    <button type="submit" disabled={status === "sending"} className={`btn ${className} w-full disabled:opacity-70 sm:w-auto sm:justify-self-start`}>
      {status === "sending" ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function FormError({ status, error }: { status: Status; error: string }) {
  return (
    <AnimatePresence>
      {status === "error" && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-start gap-2 overflow-hidden text-[0.95rem] text-[#ffb0a3]"
        >
          <AlertCircle className="mt-1 size-4 shrink-0" aria-hidden /> {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function SentPanel({
  title,
  text,
  onReset,
  urgent,
}: {
  title: string;
  text: string;
  onReset: () => void;
  urgent?: boolean;
}) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="grid justify-items-start gap-4 py-6"
    >
      <motion.span
        className="grid size-14 place-items-center rounded-full bg-ice text-[#081321]"
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
      >
        <Check className="size-7" strokeWidth={3} aria-hidden />
      </motion.span>
      <h3 className="display-md">{title}</h3>
      <p className="max-w-md opacity-80">{text}</p>
      {urgent && (
        <a href={site.phoneHref} className="btn btn-beacon">
          <Phone className="size-4" aria-hidden /> Stranded now? Call {site.phone}
        </a>
      )}
      <button type="button" onClick={onReset} className="text-sm font-semibold text-electric underline underline-offset-4">
        Send another
      </button>
    </motion.div>
  );
}
