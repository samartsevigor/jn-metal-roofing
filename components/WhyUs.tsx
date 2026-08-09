import { whyUs } from "@/lib/content";
import { Reveal } from "./Reveal";

export function WhyUs() {
  return (
    <section className="bg-bg px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.25em] text-copper uppercase">
            Why J&amp;N
          </p>
          <h2 className="mt-3 font-display text-4xl text-text md:text-5xl">
            Why choose us
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article className="relative h-full overflow-hidden rounded-3xl bg-bg-elevated p-8 shadow-[0_18px_40px_rgba(10,39,64,0.1)]">
                <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-copper to-sky-400" />
                <p className="font-display text-sm font-semibold tracking-[0.2em] text-copper">
                  0{i + 1}
                </p>
                <h3 className="mt-4 font-display text-2xl text-text">
                  {item.title}
                </h3>
                <p className="mt-3 text-muted leading-relaxed">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
