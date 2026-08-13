import Link from "next/link";
import type { ReactNode } from "react";

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 12" className={`h-3 w-[22px] ${className}`} aria-hidden>
      <path
        d="M0 6h20M15 1l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Tautan teks + panah, dengan garis emas di bawahnya. */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Link
        href={href}
        className="group inline-flex items-center gap-3 text-[14px] text-gold lg:text-[16px]"
      >
        {children}
        <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
      <div className="mt-2.5 h-px w-full bg-gold" />
    </div>
  );
}

/** Tombol pil besar — Distributor (navy) & Agent (gold). */
export function PillButton({
  href,
  children,
  tone,
}: {
  href: string;
  children: ReactNode;
  tone: "navy" | "gold";
}) {
  const styles =
    tone === "navy"
      ? "bg-navy text-white hover:bg-navy-deep"
      : "bg-gold text-white hover:brightness-[1.06]";
  return (
    <Link
      href={href}
      className={`group flex h-[58px] w-full items-center justify-between rounded-full px-8 text-[16px] transition-colors duration-200 lg:h-[66px] lg:text-[18px] ${styles}`}
    >
      {children}
      <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}

/** Tombol pil dengan garis tepi putih di atas foto. */
export function GhostButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex h-[46px] items-center gap-6 rounded-full border border-white/80 bg-black/25 px-7 text-[14px] text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-black/40 lg:text-[16px]"
    >
      {children}
      <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}

/** Judul kecil emas dengan ikon pusaran di depannya. */
export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`text-[18px] text-gold lg:text-[25px] ${className}`}>
      {children}
    </span>
  );
}
