import Image from "next/image";
import { REVIEWS_IMAGE, reviews } from "@/lib/content";
import { ReviewCard } from "./ReviewCard";
import { Reveal } from "./Reveal";

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <Image
        src={REVIEWS_IMAGE}
        alt=""
        fill
        aria-hidden
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/92 via-navy/82 to-navy/95" />
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-copper/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.25em] text-sky-300 uppercase">
            Reviews
          </p>
          <h2 className="mt-3 max-w-lg font-display text-3xl leading-[1.15] text-white sm:text-4xl md:text-5xl">
            Trusted by homeowners
          </h2>
          <p className="mt-3 max-w-md text-sky-100/80">
            Real feedback from customers across Saint John and New Brunswick.
          </p>
        </Reveal>

        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:mt-14 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
          {reviews.map((review, i) => (
            <Reveal
              key={review.name}
              delay={i * 0.06}
              className="w-[min(88vw,22rem)] shrink-0 snap-center md:w-auto md:shrink"
            >
              <ReviewCard
                name={review.name}
                initial={review.initial}
                body={review.body}
                rating={review.rating}
                className="h-full bg-white/95 backdrop-blur-sm"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
