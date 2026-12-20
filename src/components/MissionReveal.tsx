"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const statement =
  "Our mission is to help drivers get to safety after a breakdown or collision, with safe towing, secure storage, informed customers, and careful handling of every vehicle.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block pr-[0.28em]">
      {word}
    </motion.span>
  );
}

/** Mission statement that lights up word by word as it scrolls through the viewport. */
export default function MissionReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.split(" ");

  return (
    <section id="mission" className="bg-night py-28 md:py-40">
      <div className="wrap">
        <h2 className="text-base font-bold tracking-normal text-beacon [font-family:var(--font-sans)] [font-stretch:100%]">
          Our mission
        </h2>
        <p ref={ref} className="mt-6 max-w-5xl font-display text-[clamp(1.8rem,4.2vw,3.6rem)] font-extrabold leading-[1.12] [font-stretch:110%]">
          {reduce
            ? statement
            : words.map((w, i) => (
                <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              ))}
        </p>
      </div>
    </section>
  );
}
