"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";

export type Status = "idle" | "sending" | "sent" | "error";

export function useFormSubmit(formType: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState<string[]>([]);
  const startedAt = useRef(Date.now());
  const pathname = usePathname();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("formType", formType);
    data.set("startedAt", String(startedAt.current));
    data.set("page", pathname);

    setStatus("sending");
    setError("");
    setInvalid([]);
    try {
      const res = await fetch("/api/send", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setInvalid(json.fields || []);
        setError(json.error || "Your message didn't send. Please call us instead.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("You appear to be offline. Please call us instead.");
      setStatus("error");
    }
  }

  const reset = () => {
    startedAt.current = Date.now();
    setStatus("idle");
  };

  return { status, error, invalid, onSubmit, reset };
}
