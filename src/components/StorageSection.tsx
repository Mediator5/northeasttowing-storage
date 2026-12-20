import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { getService } from "@/lib/services";
import { ClipReveal, MaskLines } from "./Reveal";

export default function StorageSection() {
  const storage = getService("vehicle-storage")!;
  return (
    <section className="on-paper bg-paper py-24 text-ink md:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative grid grid-cols-6 grid-rows-6 gap-3 sm:h-[36rem]">
          <ClipReveal className="relative col-span-6 row-span-4 min-h-[18rem] overflow-hidden rounded-[10px] sm:col-span-5">
            <Image src={img.storageLot} alt="Vehicles parked in rows in a storage yard" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          </ClipReveal>
          <ClipReveal delay={0.15} className="relative col-span-3 row-span-2 min-h-[9rem] overflow-hidden rounded-[10px] sm:col-start-2">
            <Image src={img.securityFence} alt="Metal security fence and gate" fill sizes="25vw" className="object-cover" />
          </ClipReveal>
          <ClipReveal delay={0.25} className="relative col-span-3 row-span-2 min-h-[9rem] overflow-hidden rounded-[10px] sm:col-span-2">
            <Image src={img.securityCamera} alt="Security cameras on a pole" fill sizes="20vw" className="object-cover" />
          </ClipReveal>
        </div>

        <div>
          <MaskLines lines={["Picking up a", "stored vehicle?"]} className="display-lg" />
          <p className="mt-6 max-w-xl text-lg text-slate">
            Call before heading over. We&apos;ll confirm your vehicle is at our yard and tell you exactly what to bring,
            so you only make the trip once.
          </p>
          <h3 className="mt-10 font-sans text-base font-bold tracking-normal text-ink [font-stretch:100%]">
            What to bring, usually
          </h3>
          <ul className="mt-4 grid gap-3">
            {storage.ready.map((r) => (
              <li key={r} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#1f7ad1]" aria-hidden />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn btn-ink">
              <Phone className="size-4" aria-hidden /> Call {site.phone}
            </a>
            <Link href="/services/vehicle-storage#ask" className="btn border-ink/25 text-ink hover:border-ink">
              Ask about my vehicle online
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate">
            Yard: {site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}
          </p>
        </div>
      </div>
    </section>
  );
}
