"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Phone, Truck } from "lucide-react";
import { site } from "@/lib/site";

/** Thumb-reach call bar on phones, shown once the visitor scrolls past the hero. */
export default function MobileCallBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 480));

  return (
    <motion.div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-night/95 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur-xl md:hidden"
      initial={false}
      animate={{ y: show ? "0%" : "110%" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!show}
    >
      <div className="grid grid-cols-[1.35fr_1fr] gap-2">
        <a href={site.phoneHref} className="btn btn-beacon ring-pulse w-full" tabIndex={show ? 0 : -1}>
          <Phone className="size-4" aria-hidden /> Call now
        </a>
        <Link href="/contact#request" className="btn btn-ghost w-full" tabIndex={show ? 0 : -1}>
          <Truck className="size-4" aria-hidden /> Request
        </Link>
      </div>
    </motion.div>
  );
}
