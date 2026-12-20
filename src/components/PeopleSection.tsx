"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Briefcase, Car, ShieldAlert, Users } from "lucide-react";
import { img } from "@/lib/images";
import { MaskLines } from "./Reveal";

const who = [
  { icon: Car, title: "Daily drivers", text: "A dead battery in the parking lot or a flat on the way to work." },
  { icon: Users, title: "Families on the road", text: "Kids in the back seat and a car that won't start. We keep it calm." },
  { icon: ShieldAlert, title: "After a collision", text: "Recovery from the scene and a safe place for the car while you sort out insurance." },
  { icon: Briefcase, title: "Shops and businesses", text: "Moves between dealerships, repair shops and business locations." },
];

function Tile({
  src,
  alt,
  y,
  className,
}: {
  src: string;
  alt: string;
  y: MotionValue<number>;
  className: string;
}) {
  return (
    <motion.div style={{ y }} className={`relative overflow-hidden rounded-[10px] ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
    </motion.div>
  );
}

export default function PeopleSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const k = reduce ? 0 : 1;
  const slow = useTransform(scrollYProgress, [0, 1], [60 * k, -60 * k]);
  const fast = useTransform(scrollYProgress, [0, 1], [140 * k, -140 * k]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-deep py-24 md:py-32">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <MaskLines lines={["Stuck on the road?", "You're not on your own."]} className="display-lg" />
          <p className="lede mt-6">
            Breakdowns don&apos;t pick a good time. Whoever you are and wherever you&apos;re stopped, we&apos;ll talk you
            through it and get your vehicle somewhere safe.
          </p>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {who.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-line pt-5">
                <Icon className="size-6 text-electric" aria-hidden />
                <h3 className="mt-3 font-sans text-lg font-bold tracking-normal [font-stretch:100%]">{title}</h3>
                <p className="mt-1.5 text-[0.98rem] text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid h-[34rem] grid-cols-2 gap-4 sm:h-[40rem]" aria-hidden={false}>
          <div className="grid gap-4 pt-10">
            <Tile src={img.womanPhone} alt="Woman checking her phone" y={slow} className="h-full" />
            <Tile src={img.womanDriving} alt="Woman driving her car" y={slow} className="h-full" />
          </div>
          <div className="grid gap-4">
            <Tile src={img.manDriving} alt="Man behind the wheel of his car" y={fast} className="h-full" />
            <Tile src={img.mechanic} alt="Technician in red coveralls in a workshop" y={fast} className="h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
