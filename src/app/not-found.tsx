import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-night px-5 pt-24 text-center">
      <div>
        <p className="font-display text-[clamp(5rem,16vw,11rem)] font-black italic leading-none text-electric [font-stretch:125%]">404</p>
        <h1 className="display-md mt-4">This page took a wrong exit.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page you&apos;re looking for isn&apos;t here. Head home, or call us if you need help now.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-ghost">Go to homepage</Link>
          <a href={site.phoneHref} className="btn btn-primary">
            <Phone className="size-4" aria-hidden /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
