import Image from "next/image";
import { ABOUT_IMAGE, reasons } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Reasons() {
  return (
    <section className="relative bg-navy text-white">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block">
        <Image
          src={ABOUT_IMAGE}
          alt=""
          fill
          aria-hidden
          className="object-cover opacity-35"
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/40" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8 md:py-32">
        <Reveal>
          <div className="md:sticky md:top-28 md:self-start">
            <p className="text-sm font-semibold tracking-[0.25em] text-sky-300 uppercase">
              Why metal
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">
              Built to outlast
              <br />
              the weather
            </h2>
            <p className="mt-5 max-w-sm text-sky-100/75">
              Three reasons homeowners across Atlantic Canada switch to metal — and stay with it.
            </p>
            <div className="mt-8 hidden h-px w-24 bg-gradient-to-r from-sky-300 to-transparent md:block" />
          </div>
        </Reveal>

        <div className="relative">
          <div className="pointer-events-none absolute bottom-0 left-[1.15rem] top-3 w-px bg-gradient-to-b from-sky-300 via-copper to-transparent md:left-[1.4rem]" />

          <ul className="space-y-0">
            {reasons.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <li className="relative grid grid-cols-[auto_1fr] gap-5 border-b border-white/10 py-8 last:border-b-0 md:gap-8 md:py-10">
                  <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-sky-300/50 bg-navy font-display text-sm text-sky-200 md:h-11 md:w-11 md:text-base">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-display text-[4.5rem] leading-none text-white/[0.07] md:text-[6rem]">
                      0{i + 1}
                    </p>
                    <h3 className="-mt-8 font-display text-2xl text-white md:-mt-10 md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sky-100/75 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
