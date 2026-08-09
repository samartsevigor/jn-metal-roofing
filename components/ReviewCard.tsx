import { Star } from "lucide-react";

type ReviewCardProps = {
  name: string;
  initial: string;
  body: string;
  rating: number;
  className?: string;
};

export function ReviewCard({ name, initial, body, rating, className = "" }: ReviewCardProps) {
  return (
    <article
      className={`relative flex flex-col rounded-3xl border border-line/60 bg-bg-elevated p-6 shadow-[0_12px_32px_rgba(10,39,64,0.08)] md:p-7 ${className}`}
    >
      <div className="absolute inset-y-4 left-0 w-1 rounded-full bg-gradient-to-b from-copper to-sky-400" />

      <div className="flex items-start gap-3 pl-3">
        <div
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-display text-base text-white"
        >
          {initial}
        </div>
        <div className="min-w-0 pt-0.5">
          <p className="font-display text-base text-text">{name}</p>
          <div className="mt-1.5 flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: rating }, (_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden />
            ))}
          </div>
        </div>
      </div>

      <blockquote className="mt-4 pl-3 text-[0.9375rem] text-muted leading-relaxed md:text-base">
        {body}
      </blockquote>
    </article>
  );
}
