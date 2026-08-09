"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/styles.css";
import { portfolio } from "@/lib/content";
import { Reveal } from "./Reveal";

const layoutClass: Record<(typeof portfolio)[number]["layout"], string> = {
  hero: "col-span-2 aspect-[16/10] md:col-span-2 md:row-span-2 md:aspect-auto",
  tall: "col-span-1 aspect-[4/5] md:col-span-1 md:row-span-2 md:aspect-auto",
  wide: "col-span-2 aspect-[16/10] md:col-span-2 md:row-span-1 md:aspect-auto",
  default: "col-span-1 aspect-[4/5] md:col-span-1 md:row-span-1 md:aspect-auto",
};

export function Portfolio() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <section id="portfolio" className="bg-bg px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.25em] text-copper uppercase">
            Portfolio
          </p>
          <h2 className="mt-3 max-w-lg font-display text-3xl leading-[1.15] text-text sm:text-4xl md:text-5xl">
            Recent projects
          </h2>
          <p className="mt-3 max-w-md text-muted">
            Metal and shingle installs across New Brunswick — tap any photo to view full size.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 md:grid-cols-4 md:grid-rows-[repeat(3,minmax(0,12rem))] md:gap-5 lg:grid-rows-[repeat(3,minmax(0,14rem))]">
          {portfolio.map((item, i) => (
            <div key={item.src} className={layoutClass[item.layout]}>
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                className="group relative block h-full min-h-[10rem] w-full overflow-hidden rounded-2xl shadow-[0_16px_40px_rgba(10,39,64,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper md:min-h-0 md:rounded-3xl"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes={
                    item.layout === "hero" || item.layout === "wide"
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 50vw, 25vw"
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute inset-0 flex flex-col justify-end p-4 text-left md:p-5">
                  <span className="mb-2 w-fit rounded-full bg-white/15 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.15em] text-white uppercase backdrop-blur-sm">
                    {item.category}
                  </span>
                  <p className="font-display text-base text-white md:text-lg">{item.title}</p>
                </div>
                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 md:top-4 md:right-4">
                  <ZoomIn className="h-4 w-4" aria-hidden />
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={portfolio.map((item) => ({
          src: item.src,
          alt: item.alt,
          title: item.title,
          description: item.category,
        }))}
        plugins={[Counter]}
        counter={{ container: { style: { top: 0, bottom: "unset" } } }}
        styles={{
          container: { backgroundColor: "rgba(10, 39, 64, 0.96)" },
        }}
      />
    </section>
  );
}
