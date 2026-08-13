"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/content";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 8" className={`h-2 w-3 ${className}`} aria-hidden>
      <path
        d="M1 1l5 5 5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlagID() {
  return (
    <span className="block h-4 w-6 overflow-hidden rounded-[2px] border border-line/60">
      <span className="block h-1/2 bg-[#DC1F26]" />
      <span className="block h-1/2 bg-white" />
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-gold bg-white">
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center gap-6 px-5 lg:px-[60px]">
        <Link href="/" className="shrink-0">
          <Image
            src="/img/logo-sariroti.png"
            alt="Sari Roti Group"
            width={116}
            height={63}
            priority
            className="h-[52px] w-auto lg:h-[63px]"
          />
        </Link>

        {/* Menu desktop */}
        <nav className="ml-auto hidden items-center gap-[26px] xl:flex">
          {nav.map((item) => {
            const active = item.label === "Beranda";
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-1.5 text-[16px] transition-colors duration-200 hover:text-navy ${
                  active ? "font-semibold text-navy" : "text-ink"
                }`}
              >
                {item.label}
                {item.dropdown && <Chevron />}
              </Link>
            );
          })}
          <button className="flex items-center gap-1.5 text-ink" aria-label="Ganti bahasa">
            <FlagID />
            <Chevron />
          </button>
        </nav>

        {/* Tombol menu mobile */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu"
          aria-expanded={open}
          className="ml-auto flex h-10 w-10 flex-col items-center justify-center gap-[5px] xl:hidden"
        >
          <span
            className={`h-[2px] w-6 bg-navy transition-transform duration-200 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-navy transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-navy transition-transform duration-200 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Panel mobile */}
      <div
        className={`overflow-hidden border-t border-cream bg-white transition-[max-height] duration-300 xl:hidden ${
          open ? "max-h-[520px]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-5 pb-4">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between border-b border-cream py-3.5 text-[16px] ${
                item.label === "Beranda"
                  ? "font-semibold text-navy"
                  : "text-ink"
              }`}
            >
              {item.label}
              {item.dropdown && <Chevron className="text-line" />}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
