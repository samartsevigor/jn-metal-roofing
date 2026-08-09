import Image from "next/image";
import { ABOUT_IMAGE } from "@/lib/content";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="bg-bg-elevated px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-copper/25 via-sky-300/20 to-transparent" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(10,39,64,0.2)] md:aspect-[5/6]">
              <Image
                src={ABOUT_IMAGE}
                alt="Craftsmanship on a residential roof"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/95 px-5 py-3 shadow-lg backdrop-blur">
                <p className="font-display text-2xl text-navy">20+</p>
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                  Years experience
                </p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-sm font-semibold tracking-[0.25em] text-copper uppercase">
            About us
          </p>
          <h2 className="mt-3 font-display text-4xl text-text md:text-5xl">
            Protecting homes across Atlantic Canada
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            J&amp;N Metal Roofing Inc. delivers exceptional quality for residential and commercial
            properties. Every install, repair, inspection, and maintenance job is executed with
            meticulous attention to detail.
          </p>
          <p className="mt-4 text-lg text-muted leading-relaxed">
            Durable, reliable, and clean roofs that stand the test of Atlantic weather — with
            craftsmanship you can trust.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-copper-bright"
          >
            Talk to our team
          </a>
        </Reveal>
      </div>
    </section>
  );
}
