import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from "@/lib/content";
import { DEMO_DISCLAIMER } from "@/lib/demo";

export function Footer() {
  return (
    <footer className="bg-navy px-5 py-12 text-white md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl tracking-[0.18em]">J&amp;N</p>
          <p className="mt-2 max-w-sm text-sm text-sky-100/70">
            Metal roofing specialists serving New Brunswick, PEI, and Nova Scotia.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-sky-100/70 md:items-end">
          <a href={PHONE_HREF} className="transition hover:text-white">
            {PHONE}
          </a>
          <a href={EMAIL_HREF} className="transition hover:text-white">
            {EMAIL}
          </a>
          <p className="mt-2 max-w-sm text-xs leading-relaxed">{DEMO_DISCLAIMER}</p>
        </div>
      </div>
    </footer>
  );
}
