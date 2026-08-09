import Image from "next/image";
import { CONTACT_IMAGE, EMAIL_HREF, PHONE, PHONE_HREF } from "@/lib/content";
import { Reveal } from "./Reveal";

export function ContactCTA() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <Image
        src={CONTACT_IMAGE}
        alt=""
        fill
        aria-hidden
        className="object-cover object-center scale-105"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-steel/92 via-[#d9e8f5]/88 to-steel/95" />
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-copper/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-300/35 blur-3xl" />

      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] text-white shadow-[0_30px_80px_rgba(10,39,64,0.28)]">
          <Image
            src={CONTACT_IMAGE}
            alt="Residential metal roofing project"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1200px) 100vw, 1152px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-copper/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />
          <div className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-sky-300/25 blur-3xl" />

          <div className="relative px-8 py-16 md:px-16 md:py-24">
            <p className="text-sm font-semibold tracking-[0.25em] text-sky-200 uppercase">
              Contact
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl md:text-6xl">
              Free quotes. 24-hour emergency service.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-sky-100/90">
              New roof, repairs, or a few shingles — call now and we&apos;ll help.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={PHONE_HREF}
                className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-sky-100"
              >
                Call {PHONE}
              </a>
              <a
                href={EMAIL_HREF}
                className="rounded-full border border-white/45 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/15"
              >
                Email us
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
