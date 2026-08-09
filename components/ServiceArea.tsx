import { Reveal } from "./Reveal";

const places = [
  "Saint John",
  "Quispamsis",
  "Rothesay",
  "Moncton",
  "Fredericton",
  "St. Stephen",
  "PEI",
  "Nova Scotia",
];

export function ServiceArea() {
  return (
    <section
      id="area"
      className="relative overflow-hidden bg-navy px-5 py-24 text-white md:px-8 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.14]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>
      <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-copper/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-sky-400/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.25em] text-sky-300 uppercase">
            Coverage
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl md:text-5xl">
            We service all of New Brunswick
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-sky-100/80">
            From Saint John to Moncton and beyond — plus PEI and Nova Scotia for metal roofing
            specialists who show up.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {places.map((place) => (
              <li
                key={place}
                className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 font-display text-xl text-white backdrop-blur-sm transition hover:border-sky-300/50 hover:bg-white/10 md:text-2xl"
              >
                {place}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
