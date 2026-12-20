"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="font-display text-[1.15rem] font-black tracking-tight [font-stretch:125%]">NORTHEAST</span>
      <span className="mt-1 text-[0.68rem] font-bold tracking-[0.14em] text-electric">TOWING &amp; STORAGE</span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > 320 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`border-b transition-colors duration-300 ${
            solid || open ? "border-line/70 bg-night/85 backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
        >
          <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
            <Link href="/" aria-label={`${site.shortName} home`} className="shrink-0">
              <Wordmark />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
              {nav.map((n) => {
                const active = pathname === n.href;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`relative text-[0.95rem] font-semibold transition-colors hover:text-ice ${
                      active ? "text-ice" : "text-frost"
                    }`}
                  >
                    {n.label}
                    {active && (
                      <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-beacon" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a href={site.phoneHref} className="btn btn-primary !min-h-11 !px-4 text-[0.95rem]">
                <Phone className="size-4" aria-hidden />
                <span className="hidden sm:inline">{site.phone}</span>
                <span className="sm:hidden">Call</span>
              </a>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-[5px] border border-line lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-night pt-[4.5rem] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center gap-2">
              {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.5 }}
                >
                  <Link
                    href={n.href}
                    className="block py-2 font-display text-4xl font-black [font-stretch:115%] hover:text-ice"
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="wrap grid gap-3 pb-10">
              <a href={site.phoneHref} className="btn btn-primary w-full">
                <Phone className="size-4" /> Call {site.phone}
              </a>
              <Link href="/contact#request" className="btn btn-ghost w-full">
                Request a tow online
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
