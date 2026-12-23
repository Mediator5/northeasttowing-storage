import type { Metadata } from "next";
import { Navigation, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import RequestSection from "@/components/RequestSection";
import ContactForm from "@/components/ContactForm";
import { MaskLines } from "@/components/Reveal";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and directions",
  description: `Call ${site.phone} for towing and pickup questions, or email ${site.email}. Yard at ${site.address.street}, Houston, TX ${site.address.postal}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title={["Talk to a", "real person."]}
        lede="Call for towing or pickup questions. Email for general and business inquiries."
        image={img.womanPhoneCar}
      >
        <a href={site.phoneHref} className="btn btn-primary">
          <Phone className="size-4" aria-hidden /> Call {site.phone}
        </a>
        <a href={site.mapsDirections} target="_blank" rel="noopener" className="btn btn-ghost">
          <Navigation className="size-4" aria-hidden /> Get directions
        </a>
      </PageHero>

      <RequestSection />

      <section className="bg-night py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <MaskLines lines={["General and", "business inquiries."]} className="display-lg" />
            <p className="lede mt-6">
              Questions about billing, fleet or dealership work, or anything that isn&apos;t urgent. We reply by email.
            </p>
          </div>
          <div className="rounded-[10px] border border-line bg-panel p-6 sm:p-9">
            <ContactForm />
          </div>
        </div>
      </section>

      <section id="find-us" className="scroll-mt-24 bg-panel">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="wrap py-20 lg:ml-[max(1.25rem,calc((100vw-78rem)/2))] lg:mr-0 lg:w-auto lg:pr-12">
            <h2 className="display-lg">Find the yard.</h2>
            <p className="mt-6 text-xl font-semibold">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postal}
            </p>
            <p className="mt-4">
              Main line{" "}
              <a href={site.phoneHref} className="font-semibold text-electric hover:text-ice">{site.phone}</a>
              <br />
              Toll-free{" "}
              <a href={site.tollFreeHref} className="font-semibold text-electric hover:text-ice">{site.tollFree}</a>
            </p>
            <p className="mt-4 text-muted">Calling before you visit saves you a trip. We&apos;ll confirm your vehicle is here and what to bring.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.mapsDirections} target="_blank" rel="noopener" className="btn btn-primary">
                <Navigation className="size-4" aria-hidden /> Open directions in Google Maps
              </a>
              <a href={site.phoneHref} className="btn btn-ghost">
                <Phone className="size-4" aria-hidden /> {site.phone}
              </a>
            </div>
          </div>
          <iframe
            title="Map showing Northeast Towing & Storage at 8740 Homestead Rd., Houston"
            src={site.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[26rem] w-full border-0 grayscale-[0.4] invert-[0.92] hue-rotate-180 lg:h-full lg:min-h-[32rem]"
          />
        </div>
      </section>
    </>
  );
}
