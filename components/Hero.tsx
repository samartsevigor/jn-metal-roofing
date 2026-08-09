"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_IMAGE, PHONE, PHONE_HREF } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <Image
        src={HERO_IMAGE}
        alt="Standing-seam metal roof under dramatic sky"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a2740]/92 via-[#0f3a5c]/70 to-[#1a5a8a]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a2740]/85 via-transparent to-[#0a2740]/35" />

      <svg
        className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 opacity-40 md:block"
        viewBox="0 0 600 900"
        fill="none"
        aria-hidden
      >
        <path d="M40 0 L220 900" stroke="rgba(120,190,240,0.45)" strokeWidth="1" />
        <path d="M120 0 L300 900" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <path d="M200 0 L380 900" stroke="rgba(120,190,240,0.3)" strokeWidth="1" />
        <path d="M280 0 L460 900" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-sm tracking-[0.35em] text-sky-200 uppercase"
        >
          J&amp;N Metal Roofing Inc.
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 max-w-3xl font-display text-5xl leading-[1.2] text-white md:text-7xl lg:text-8xl"
        >
          Metal roofs.
          <br />
          Built for the elements.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 max-w-xl text-lg text-sky-100/85 md:text-xl"
        >
          Unbeatable performance and clean design — free estimates and 24-hour emergency
          service across New Brunswick.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={PHONE_HREF}
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0f2438] transition hover:bg-sky-100"
          >
            Call {PHONE}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition hover:border-white hover:bg-white/10"
          >
            Free estimate
          </a>
        </motion.div>
      </div>
    </section>
  );
}
