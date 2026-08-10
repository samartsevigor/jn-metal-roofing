import { DEMO_DISCLAIMER_LINES } from "@/lib/demo";

export function DemoBanner() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center px-5"
      aria-hidden
    >
      <div className="rounded-2xl bg-[#ff0000] px-6 py-4 text-center shadow-lg md:px-8 md:py-5">
        {DEMO_DISCLAIMER_LINES.map((line) => (
          <p
            key={line}
            className="text-sm font-semibold leading-snug text-white md:text-base"
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
