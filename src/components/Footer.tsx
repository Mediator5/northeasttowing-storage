import Link from "next/link";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Wordmark } from "./Header";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-night pb-28 pt-16 text-muted md:pb-12">
      <div className="wrap grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="max-w-xs">
          <Wordmark className="text-frost" />
          <p className="mt-5 text-[0.95rem]">
            Safe towing, roadside help and secure vehicle storage for drivers across the Houston area.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-normal text-frost [font-stretch:100%]">Services</h2>
          <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-ice">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact#request" className="hover:text-ice">
                Request a tow
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-normal text-frost [font-stretch:100%]">Company</h2>
          <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
            {nav
              .filter((n) => n.href !== "/services")
              .map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-ice">
                    {n.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/privacy" className="hover:text-ice">
                Privacy
              </Link>
            </li>
          </ul>
        </div>

        <address className="grid gap-3.5 text-[0.95rem] not-italic">
          <a href={site.phoneHref} className="flex items-start gap-3 font-semibold text-frost hover:text-ice">
            <Phone className="mt-0.5 size-4 shrink-0 text-beacon" aria-hidden /> {site.phone}
          </a>
          <a href={site.tollFreeHref} className="flex items-start gap-3 hover:text-ice">
            <Phone className="mt-0.5 size-4 shrink-0 text-beacon" aria-hidden /> {site.tollFree} (toll-free)
          </a>
          <a href={`mailto:${site.email}`} className="flex items-start gap-3 break-all text-electric hover:text-ice">
            <Mail className="mt-0.5 size-4 shrink-0 text-beacon" aria-hidden /> {site.email}
          </a>
          <a href={site.mapsDirections} target="_blank" rel="noopener" className="flex items-start gap-3 hover:text-ice">
            <MapPin className="mt-0.5 size-4 shrink-0 text-beacon" aria-hidden />
            <span>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postal}
            </span>
          </a>
          <p className="flex items-start gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-beacon" aria-hidden /> {site.hours}
          </p>
        </address>
      </div>

      <div className="wrap mt-14 flex flex-col gap-3 border-t border-line pt-6 text-sm sm:flex-row sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>Houston, Texas</p>
      </div>
    </footer>
  );
}
