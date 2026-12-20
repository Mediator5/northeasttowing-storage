"use client";

import { MapPin, Phone, Truck } from "lucide-react";
import { motion } from "framer-motion";
import { useFormSubmit } from "./useFormSubmit";
import { Honeypot } from "./FormParts";
import { SERVICE_OPTIONS } from "./TowRequestForm";
import { site } from "@/lib/site";

/** Three-field request bar that sits under the homepage hero. */
export default function QuickRequest() {
  const { status, error, invalid, onSubmit, reset } = useFormSubmit("quick-request");

  return (
    <div className="relative overflow-hidden rounded-[10px] border border-line bg-panel shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
      <div className="lightbar" aria-hidden />
      <div className="p-5 sm:p-7">
        {status === "sent" ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-black [font-stretch:112%]">Got it. We&apos;ll call you right back.</p>
              <p className="mt-1 text-muted">Can&apos;t wait? Call us now.</p>
            </div>
            <div className="flex gap-3">
              <a href={site.phoneHref} className="btn btn-beacon">
                <Phone className="size-4" aria-hidden /> {site.phone}
              </a>
              <button onClick={reset} className="btn btn-ghost">
                New request
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="relative">
            <Honeypot />
            <p className="mb-4 font-display text-xl font-black [font-stretch:112%] sm:text-2xl">
              Need a tow? Leave your number and we&apos;ll call you back.
            </p>
            <div className="grid gap-3 md:grid-cols-[1fr_1.4fr_1fr_auto]">
              <label className="sr-only" htmlFor="q-phone">Phone</label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
                <input id="q-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="Your phone" aria-invalid={invalid.includes("phone") || undefined} className="field-input !pl-10" />
              </div>
              <label className="sr-only" htmlFor="q-location">Where is the vehicle?</label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
                <input id="q-location" name="location" required placeholder="Where is the vehicle?" aria-invalid={invalid.includes("location") || undefined} className="field-input !pl-10" />
              </div>
              <label className="sr-only" htmlFor="q-service">Service</label>
              <select id="q-service" name="service" defaultValue="" className="field-input">
                <option value="" disabled>Service</option>
                {SERVICE_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <button type="submit" disabled={status === "sending"} className="btn btn-beacon disabled:opacity-70">
                <Truck className="size-4" aria-hidden /> {status === "sending" ? "Sending…" : "Call me back"}
              </button>
            </div>
            {status === "error" && (
              <p role="alert" className="mt-3 text-[0.95rem] text-[#ffb0a3]">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
