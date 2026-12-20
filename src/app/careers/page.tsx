import type { Metadata } from "next";
import Image from "next/image";
import { Headset, Truck } from "lucide-react";
import PageHero from "@/components/PageHero";
import CareersForm from "@/components/CareersForm";
import { ClipReveal, MaskLines } from "@/components/Reveal";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Careers: tow truck driver and towing dispatcher jobs",
  description:
    "Apply to Northeast Towing & Storage in Houston, TX. We're accepting applications for tow truck drivers and towing dispatchers.",
  alternates: { canonical: "/careers" },
};

const roles = [
  {
    icon: Truck,
    title: "Tow Truck Driver",
    text: "Respond to breakdowns and collisions across the Houston area, load and secure vehicles, and deliver them safely. Nights, weekends and on-call shifts are part of the job.",
    image: img.towTruckStreet,
  },
  {
    icon: Headset,
    title: "Towing Dispatcher",
    text: "Be the calm voice on the phone. Take calls, gather location and vehicle details, route drivers and keep customers informed from start to finish.",
    image: img.womanPhone,
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumb="Careers"
        title={["Help Houston drivers", "get home safe."]}
        lede="We're accepting applications for tow truck drivers and towing dispatchers in the Houston area. Tell us about yourself below."
        image={img.mechanic}
      />

      <section className="bg-night py-20 md:py-28">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {roles.map(({ icon: Icon, title, text, image }, i) => (
            <article key={title} className="overflow-hidden rounded-[10px] border border-line bg-panel">
              <ClipReveal delay={i * 0.1} className="relative aspect-[16/9]">
                <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </ClipReveal>
              <div className="p-7">
                <Icon className="size-7 text-beacon" aria-hidden />
                <h2 className="display-md mt-4">{title}</h2>
                <p className="mt-3 text-muted">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-deep py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <MaskLines lines={["Job", "application."]} className="display-lg" />
            <p className="lede mt-6">
              It takes about five minutes. Your application goes straight to our hiring team, and we&apos;ll reach out
              if it&apos;s a fit.
            </p>
          </div>
          <div className="rounded-[10px] border border-line bg-panel p-6 sm:p-9">
            <CareersForm />
          </div>
        </div>
      </section>
    </>
  );
}
