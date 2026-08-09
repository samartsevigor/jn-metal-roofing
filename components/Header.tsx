"use client";

import { useEffect, useState } from "react";
import { PHONE, PHONE_HREF } from "@/lib/content";

const links = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#area", label: "Service Area" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-bg/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <a
          href="#top"
          className={`font-display text-xl tracking-[0.18em] md:text-2xl ${
            scrolled ? "text-text" : "text-white"
          }`}
        >
          J&amp;N
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                scrolled
                  ? "text-muted hover:text-text"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={PHONE_HREF}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            scrolled
              ? "bg-copper text-white hover:bg-copper-bright"
              : "bg-white text-[#0f2438] hover:bg-sky-100"
          }`}
        >
          {PHONE}
        </a>
      </div>
    </header>
  );
}
