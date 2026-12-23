import { Mail, MapPin, Navigation, Phone, Clock } from "lucide-react";
import { site } from "@/lib/site";
import TowRequestForm from "./TowRequestForm";
import { MaskLines } from "./Reveal";

export default function RequestSection({ defaultService }: { defaultService?: string }) {
  return (
    <section id="request" className="scroll-mt-24 bg-deep py-24 md:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <MaskLines lines={["Request a tow", "or roadside help."]} className="display-lg" />
          <p className="lede mt-6">
            Call for towing or pickup questions. Use the form if you&apos;d rather we call you, and email for general
            and business inquiries.
          </p>

          <a
            href={site.phoneHref}
            className="group mt-10 flex items-center gap-5 rounded-[10px] border border-line bg-night p-5 transition-colors hover:border-beacon"
          >
            <span className="ring-pulse grid size-14 shrink-0 place-items-center rounded-full bg-beacon text-[#1d1203]">
              <Phone className="size-6" aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-muted">Fastest way to reach us</span>
              <span className="block whitespace-nowrap font-display text-[1.7rem] font-black [font-stretch:112%] group-hover:text-beacon sm:text-3xl">
                {site.phone}
              </span>
            </span>
          </a>

          <dl className="mt-8 grid gap-5 text-[0.98rem]">
            <div className="flex gap-4">
              <dt className="sr-only">Toll-free</dt>
              <Phone className="mt-1 size-5 shrink-0 text-electric" aria-hidden />
              <dd>
                Toll-free:{" "}
                <a href={site.tollFreeHref} className="font-semibold text-electric hover:text-ice">
                  {site.tollFree}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="sr-only">Email</dt>
              <Mail className="mt-1 size-5 shrink-0 text-electric" aria-hidden />
              <dd>
                <a href={`mailto:${site.email}`} className="break-all text-electric hover:text-ice">
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="sr-only">Address</dt>
              <MapPin className="mt-1 size-5 shrink-0 text-electric" aria-hidden />
              <dd>
                {site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}
                <a href={site.mapsDirections} target="_blank" rel="noopener" className="mt-1 flex items-center gap-1.5 font-semibold text-electric hover:text-ice">
                  <Navigation className="size-4" aria-hidden /> Open directions in Google Maps
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="sr-only">Hours</dt>
              <Clock className="mt-1 size-5 shrink-0 text-electric" aria-hidden />
              <dd>{site.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[10px] border border-line bg-panel p-6 sm:p-9">
          <TowRequestForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
