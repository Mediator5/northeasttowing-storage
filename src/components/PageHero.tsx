"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PageHero({
  title,
  lede,
  image,
  imageAlt = "",
  children,
  crumb,
}: {
  title: string[];
  lede: string;
  image: string;
  imageAlt?: string;
  children?: ReactNode;
  crumb?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.14]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-[4.5rem]">
      <motion.div className="absolute inset-0 -z-10" style={{ y, scale }}>
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#080b13_25%,rgb(8_11_19/0.82)_55%,rgb(11_36_83/0.45))]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-night to-transparent" aria-hidden />

      <div className="wrap py-24 md:py-36">
        {crumb && (
          <motion.p className="text-sm font-semibold text-beacon" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            {crumb}
          </motion.p>
        )}
        <h1 className="display-xl mt-4 max-w-5xl">
          {title.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === title.length - 1 && title.length > 1 ? "italic text-electric" : ""}`}
                initial={reduce ? { opacity: 0 } : { y: "108%" }}
                animate={reduce ? { opacity: 1 } : { y: "0%" }}
                transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="lede mt-7" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.45 }}>
          {lede}
        </motion.p>
        {children && (
          <motion.div className="mt-9 flex flex-wrap gap-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.55 }}>
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
