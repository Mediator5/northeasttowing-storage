import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import RequestSection from "@/components/RequestSection";
import CtaBand from "@/components/CtaBand";
import { ClipReveal, MaskLines } from "@/components/Reveal";
import { services } from "@/lib/services";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Towing, roadside assistance and vehicle storage",
  description:
    "Breakdown and collision towing, flatbed transport, jump starts, flat tires, lockouts, fuel delivery and secure vehicle storage in Houston, TX.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title={["Whatever stopped you,", "we'll help you move."]}
        lede="Towing, roadside help and secure storage from a local Houston team. Tell us what happened and we'll match the right help to it."
        image={img.towTruckRoad2}
      >
        <a href={site.phoneHref} className="btn btn-primary">
          <Phone className="size-4" aria-hidden /> Call {site.phone}
        </a>
        <Link href="#request" className="btn btn-ghost">
          Request online
        </Link>
      </PageHero>

      <section className="bg-night py-20 md:py-28">
        <div className="wrap grid gap-24">
          {services.map((s, i) => (
            <article key={s.slug} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <ClipReveal className="relative aspect-[5/4] overflow-hidden rounded-[10px]">
                <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </ClipReveal>
              <div>
                <p className="text-sm font-semibold text-beacon">{s.kicker}</p>
                <MaskLines lines={[s.title]} className="display-lg mt-3" />
                <p className="lede mt-5">{s.intro}</p>
                <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {s.includes.map((x) => (
                    <li key={x.title} className="border-l-2 border-beacon pl-4">
                      <span className="block font-bold">{x.title}</span>
                      <span className="block text-[0.95rem] text-muted">{x.text}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="btn btn-ghost mt-9">
                  More about {s.title.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <RequestSection />
      <CtaBand />
    </>
  );
}
