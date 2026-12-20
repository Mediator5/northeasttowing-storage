"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { useMedia } from "./useMedia";

const steps = [
  {
    title: "Call or send a request",
    text: `Ring ${site.phone} or use the form. Tell us where you're stopped and what the vehicle is doing.`,
    image: img.womanPhoneOutdoors,
    alt: "Woman on her phone outdoors calling for help",
  },
  {
    title: "We go over the details",
    text: "Location, vehicle, where it's going and what it will cost. You know the plan before the truck rolls.",
    image: img.womanPhoneCar,
    alt: "Driver on the phone inside her car",
  },
  {
    title: "Careful hook-up",
    text: "Your vehicle is secured and loaded with care, the way we'd want our own handled.",
    image: img.flatbedLoading,
    alt: "Blue car being loaded onto a flatbed tow truck",
  },
  {
    title: "Delivered or stored",
    text: "To your home, your shop, or our secure yard on Homestead Rd. until you're ready.",
    image: img.storageLot,
    alt: "Rows of parked vehicles in a storage lot",
  },
];

function Step({ s, i }: { s: (typeof steps)[number]; i: number }) {
  return (
    <article className="relative w-full shrink-0 lg:w-[30rem]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
        <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 30rem, 90vw" className="object-cover" />
      </div>
      <div className="mt-6 flex items-baseline gap-4">
        <span className="font-display text-5xl font-black italic text-beacon [font-stretch:125%]">{i + 1}</span>
        <h3 className="display-md">{s.title}</h3>
      </div>
      <p className="mt-3 max-w-sm text-muted">{s.text}</p>
    </article>
  );
}

/** A pinned, horizontally scrolling walk through a tow, with a road that fills as you go. */
export default function ProcessRoad() {
  const desktop = useMedia("(min-width: 1024px)");
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    if (!track.current) return;
    const measure = () => setDistance(Math.max(0, track.current!.scrollWidth - window.innerWidth + 80));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [desktop]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const road = useTransform(smooth, [0, 1], [0, 1]);

  const { scrollYProgress: listProgress } = useScroll({ target: section, offset: ["start 70%", "end 60%"] });
  const roadY = useTransform(listProgress, [0, 1], [0, 1]);

  const pinned = desktop && !reduce;

  return (
    <section
      ref={section}
      aria-labelledby="process-title"
      className="relative bg-night"
      style={{ height: pinned ? `calc(100vh + ${distance}px)` : undefined }}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        <div className="wrap">
          <h2 id="process-title" className="display-lg max-w-3xl">
            From the shoulder to safe, in four steps.
          </h2>
        </div>

        {pinned ? (
          <div className="mt-12">
            <motion.div ref={track} style={{ x }} className="flex w-max gap-12 pl-[max(1.25rem,calc((100vw-78rem)/2))] pr-24">
              {steps.map((s, i) => (
                <Step key={s.title} s={s} i={i} />
              ))}
            </motion.div>
            {/* The road */}
            <div className="wrap relative mt-12 h-3" aria-hidden>
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#28334a_0_22px,transparent_22px_38px)]" />
              <motion.div style={{ scaleX: road }} className="absolute inset-x-0 top-1/2 h-[3px] origin-left -translate-y-1/2 bg-beacon shadow-[0_0_14px_rgb(255_181_71/0.7)]" />
            </div>
          </div>
        ) : (
          <div ref={track} className="wrap relative mt-12 grid gap-14 pl-8">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-[repeating-linear-gradient(180deg,#28334a_0_18px,transparent_18px_30px)]" aria-hidden />
            <motion.div style={{ scaleY: roadY }} className="absolute bottom-0 left-0 top-0 w-[3px] origin-top bg-beacon" aria-hidden />
            {steps.map((s, i) => (
              <Step key={s.title} s={s} i={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
