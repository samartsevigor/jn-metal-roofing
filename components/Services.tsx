import Image from "next/image";
import { services } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="bg-steel px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-[0.25em] text-copper uppercase">
                Services
              </p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl text-text md:text-5xl">
                New roof or repairs — we can help
              </h2>
            </div>
            <p className="max-w-sm text-muted md:text-right">
              Metal, shingles, and emergency fixes — done right for Atlantic weather.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.08}>
              <a
                href="#contact"
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(10,39,64,0.18)]"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-semibold tracking-[0.2em] text-sky-200 uppercase">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-sky-100/85">{service.body}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
