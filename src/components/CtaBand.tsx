import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { MaskLines } from "./Reveal";

export default function CtaBand({
  title = ["Stopped somewhere?", "Call us now."],
  image = img.wetHighway,
}: {
  title?: string[];
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="lightbar" aria-hidden />
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/40" aria-hidden />
      <div className="wrap flex flex-col gap-10 py-24 md:flex-row md:items-end md:justify-between md:py-32">
        <div>
          <MaskLines lines={title} className="display-lg" />
          <p className="lede mt-5">Have your location and vehicle details ready. We&apos;ll take it from there.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={site.phoneHref} className="btn btn-beacon text-lg">
            <Phone className="size-5" aria-hidden /> {site.phone}
          </a>
          <Link href="/contact#request" className="btn btn-ghost">
            Request a tow online
          </Link>
        </div>
      </div>
    </section>
  );
}
