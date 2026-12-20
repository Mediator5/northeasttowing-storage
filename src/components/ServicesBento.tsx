"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { ClipReveal, MaskLines } from "./Reveal";

function Card({ i, tall }: { i: number; tall?: boolean }) {
  const s = services[i];
  return (
    <ClipReveal delay={i * 0.08} className={`group relative overflow-hidden rounded-[10px] ${tall ? "min-h-[30rem] lg:min-h-full" : "min-h-[22rem]"}`}>
      <Link href={`/services/${s.slug}`} className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
        <Image
          src={s.image}
          alt=""
          fill
          sizes={tall ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
          className="-z-10 object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/5" aria-hidden />
        <p className="text-sm font-semibold text-beacon">{s.kicker}</p>
        <div className="mt-2 flex items-end justify-between gap-6">
          <h3 className={tall ? "display-lg" : "display-md"}>{s.title}</h3>
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-frost/30 transition-colors duration-300 group-hover:border-ice group-hover:bg-ice group-hover:text-[#081321]">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </div>
        <p className="mt-3 max-w-md text-muted">{s.summary}</p>
      </Link>
    </ClipReveal>
  );
}

export default function ServicesBento() {
  return (
    <section id="services" className="bg-panel py-24 md:py-32">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <MaskLines lines={["Three ways we", "get you moving."]} className="display-lg" />
          <Link href="/services" className="btn btn-ghost w-fit">
            All services
          </Link>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-2">
          <div className="lg:row-span-2 lg:grid">
            <Card i={0} tall />
          </div>
          <Card i={1} />
          <Card i={2} />
        </div>
      </div>
    </section>
  );
}
