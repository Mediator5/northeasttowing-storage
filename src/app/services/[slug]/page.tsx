import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClipboardList, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import RequestSection from "@/components/RequestSection";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import StoragePickupForm from "@/components/StoragePickupForm";
import { ClipReveal, MaskLines } from "@/components/Reveal";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Houston, TX`,
    description: `${s.summary} Call ${site.phone}.`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: [{ url: `${s.image}&w=1200` }] },
  };
}

const heroTitles: Record<string, string[]> = {
  towing: ["Towing that treats", "your car right."],
  "roadside-assistance": ["Roadside help,", "right where you are."],
  "vehicle-storage": ["Your vehicle,", "kept secure."],
};

const defaultService: Record<string, string> = {
  towing: "Towing — breakdown",
  "roadside-assistance": "Jump start",
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const isStorage = s.slug === "vehicle-storage";
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero crumb={s.title} title={heroTitles[s.slug] ?? [s.title]} lede={s.summary} image={s.image}>
        <a href={site.phoneHref} className="btn btn-primary">
          <Phone className="size-4" aria-hidden /> Call {site.phone}
        </a>
        <Link href={isStorage ? "#ask" : "#request"} className="btn btn-ghost">
          {isStorage ? "Ask about my vehicle" : "Request online"}
        </Link>
      </PageHero>

      <section className="bg-night py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="max-w-2xl font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-bold leading-snug [font-stretch:105%]">
              {s.intro}
            </p>
            <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {s.includes.map((x) => (
                <li key={x.title} className="border-t border-line pt-5">
                  <h2 className="font-sans text-xl font-bold tracking-normal [font-stretch:100%]">{x.title}</h2>
                  <p className="mt-2 text-muted">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-[10px] border border-line bg-panel p-7 lg:sticky lg:top-28">
            <ClipboardList className="size-7 text-beacon" aria-hidden />
            <h2 className="mt-4 font-sans text-xl font-bold tracking-normal [font-stretch:100%]">
              {isStorage ? "What to bring for pickup" : "Have this ready when you call"}
            </h2>
            <ul className="mt-5 grid gap-3">
              {s.ready.map((r) => (
                <li key={r} className="flex gap-3 text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-electric" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
            {isStorage && <p className="mt-5 text-sm text-muted">Call first to confirm. Requirements can vary by vehicle and situation.</p>}
            <a href={site.phoneHref} className="btn btn-primary mt-7 w-full">
              <Phone className="size-4" aria-hidden /> {site.phone}
            </a>
          </aside>
        </div>
      </section>

      <section aria-label="Photos" className="bg-night pb-20 md:pb-28">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {s.gallery.map((g, i) => (
            <ClipReveal key={g} delay={i * 0.1} className={`relative overflow-hidden rounded-[10px] ${i === 1 ? "aspect-[3/4] md:-mt-10" : "aspect-[3/4]"}`}>
              <Image src={g} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </ClipReveal>
          ))}
        </div>
      </section>

      {isStorage ? (
        <section id="ask" className="on-paper scroll-mt-24 bg-paper py-24 text-ink md:py-32">
          <div className="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <MaskLines lines={["Ask about", "your vehicle."]} className="display-lg" />
              <p className="mt-6 max-w-md text-lg text-slate">
                Send the details and we&apos;ll check the yard. For same-day pickup, calling is quickest.
              </p>
              <p className="mt-8 font-semibold">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
              </p>
              <a href={site.mapsDirections} target="_blank" rel="noopener" className="mt-3 inline-block font-semibold text-[#1f7ad1] underline underline-offset-4">
                Open directions in Google Maps
              </a>
            </div>
            <div className="rounded-[10px] bg-white p-6 shadow-[0_20px_60px_-30px_rgb(13_20_36/0.35)] sm:p-9">
              <StoragePickupForm />
            </div>
          </div>
        </section>
      ) : (
        <RequestSection defaultService={defaultService[s.slug]} />
      )}

      <Faq items={s.faqs} title={`${s.title}: common questions`} />

      <section className="bg-panel py-20">
        <div className="wrap">
          <h2 className="display-md">Other ways we help</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="group relative isolate flex min-h-56 flex-col justify-end overflow-hidden rounded-[10px] p-7">
                <Image src={o.image} alt="" fill sizes="50vw" className="-z-10 object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night to-night/20" aria-hidden />
                <h3 className="display-md">{o.title}</h3>
                <p className="mt-2 max-w-md text-muted">{o.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
