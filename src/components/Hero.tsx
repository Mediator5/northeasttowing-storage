"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Phone, Navigation } from "lucide-react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import QuickRequest from "./QuickRequest";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, reduce ? 1.05 : 1.18]);
  const artY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const artRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -3]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-[4.5rem]">
      {/* Night highway, slowly drifting behind a navy glow (the draft's radial gradient) */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: bgY, scale: bgScale }} aria-hidden>
        <Image src={img.highwayNight} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
      </motion.div>
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(at 76% 47%, rgb(11 36 83 / 0.85) 0%, #080b13 62%)" }}
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-night to-transparent" aria-hidden />

      <div className="wrap grid items-center gap-12 pb-12 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-16">
        <motion.div style={{ y: copyY, opacity: fade }}>
          <motion.p
            className="text-sm font-extrabold tracking-[0.18em] text-electric"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease }}
          >
            HOUSTON, TEXAS
          </motion.p>

          <h1 className="display-hero mt-5">
            {["Safe towing.", "Secure storage."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em] lg:whitespace-nowrap">
                <motion.span
                  className={`block ${i === 1 ? "italic text-electric" : ""}`}
                  initial={reduce ? { opacity: 0 } : { y: "108%" }}
                  animate={reduce ? { opacity: 1 } : { y: "0%" }}
                  transition={{ duration: 1, ease, delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="lede mt-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
          >
            Northeast Towing &amp; Storage, LLC helps Houston-area drivers with towing, roadside assistance, and vehicle
            storage. One call gets a real person who&apos;ll tell you what happens next.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.62 }}
          >
            <a href={site.phoneHref} className="btn btn-primary text-[1.05rem]">
              <Phone className="size-4" aria-hidden /> Call {site.phone}
            </a>
            <Link href="/contact#find-us" className="btn btn-ghost">
              <Navigation className="size-4" aria-hidden /> Get directions
            </Link>
          </motion.div>
        </motion.div>

        {/* Brand artwork in a chrome frame, with the light bar on top */}
        <motion.div
          className="relative mx-auto w-full max-w-[38rem]"
          style={{ y: artY, rotate: artRotate }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.25 }}
        >
          <div className="absolute -inset-10 -z-10 rounded-full bg-electric/20 blur-3xl" aria-hidden />
          <div className="overflow-hidden rounded-[10px] border border-line bg-night shadow-[0_40px_120px_-40px_rgb(98_186_255/0.45)]">
            <div className="lightbar" aria-hidden />
            <Image
              src={img.logo}
              alt="Artwork of a white Northeast Towing & Storage tow truck against a blue Houston skyline"
              width={782}
              height={522}
              priority
              sizes="(min-width: 1024px) 38rem, 92vw"
              className="h-auto w-full"
            />
          </div>
        </motion.div>
      </div>

      <div className="wrap relative pb-16 md:pb-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.8 }}>
          <QuickRequest />
        </motion.div>
      </div>
    </section>
  );
}
