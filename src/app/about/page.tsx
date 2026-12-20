import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eye, HandHeart, Lock, ShieldCheck, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import MissionReveal from "@/components/MissionReveal";
import CtaBand from "@/components/CtaBand";
import { ClipReveal, MaskLines } from "@/components/Reveal";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our mission",
  description:
    "Northeast Towing & Storage, LLC helps Houston drivers get to safety after a breakdown or collision, with safe towing, secure storage and careful handling.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: ShieldCheck, title: "Safe towing", text: "Safety at the scene comes first: for you, for other drivers and for our crew." },
  { icon: Lock, title: "Secure storage", text: "Vehicles stay in our yard on Homestead Rd. and are released only to the right person." },
  { icon: Eye, title: "Informed customers", text: "You hear the plan and the cost up front, and you know what to bring before you visit." },
  { icon: HandHeart, title: "Careful handling", text: "We load, strap and move every vehicle the way we'd want our own treated." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="Mission"
        title={["A Houston team", "that shows up."]}
        lede="Northeast Towing & Storage gives drivers in our part of the city a towing company they can count on: straight answers, careful work and a secure place for their vehicle."
        image={img.flatbedParked}
      />

      <MissionReveal />

      <section className="bg-panel py-24 md:py-32">
        <div className="wrap">
          <MaskLines lines={["What we hold", "ourselves to."]} className="display-lg max-w-3xl" />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-panel p-7">
                <Icon className="size-7 text-beacon" aria-hidden />
                <h3 className="mt-5 font-sans text-xl font-bold tracking-normal [font-stretch:100%]">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-night py-24 md:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div className="grid grid-cols-3 gap-3">
            {[img.manSmiling, img.womanSmiling2, img.manBeanie, img.womanSmiling, img.manBeard, img.manSmiling2].map((src, i) => (
              <ClipReveal key={src} delay={i * 0.06} className={`relative aspect-[3/4] overflow-hidden rounded-[10px] ${i % 3 === 1 ? "translate-y-8" : ""}`}>
                <Image src={src} alt="" fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
              </ClipReveal>
            ))}
          </div>
          <div>
            <MaskLines lines={["Neighbors helping", "neighbors."]} className="display-lg" />
            <p className="lede mt-6">
              We&apos;re based at {site.address.street} in Northeast Houston and serve the drivers, families and
              businesses around us. When you call, you&apos;re talking to people who know these roads.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn btn-primary">
                <Phone className="size-4" aria-hidden /> Call {site.phone}
              </a>
              <Link href="/careers" className="btn btn-ghost">
                Join the team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
