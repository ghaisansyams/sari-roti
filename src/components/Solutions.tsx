import Image from "next/image";
import Link from "next/link";
import { solutions } from "@/lib/content";
import { Swirl, SwirlWatermark } from "./Swirl";
import { Reveal } from "./Reveal";

function CartIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden>
      <path
        d="M1 2h3l2.2 9.6a1.6 1.6 0 001.6 1.2h7.3a1.6 1.6 0 001.6-1.2L18 5.5H5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="17" r="1.4" fill="currentColor" />
      <circle cx="15" cy="17" r="1.4" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#25D366]">
      <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] fill-white" aria-hidden>
        <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3-1.3-5-4.4-5.2-4.6-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.9 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.9-1c.2-.2.4-.2.6-.1l2 1c.2.1.4.2.4.3.1.1.1.6-.1 1.3z" />
      </svg>
    </span>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden>
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M2 10h16M10 2c2.2 2.3 3.3 5 3.3 8s-1.1 5.7-3.3 8c-2.2-2.3-3.3-5-3.3-8s1.1-5.7 3.3-8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Solutions() {
  const { family, business } = solutions;

  return (
    <section className="relative isolate overflow-hidden py-16 lg:py-24">
      {/* Node 242px di x=1158, y=1611 — sejajar heading, menempel tepi kanan */}
      <SwirlWatermark
        size={242}
        className="top-12 -right-6 hidden opacity-70 lg:block"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-[60px]">
        <Reveal>
          <div className="flex items-center gap-2.5">
            <Swirl size={24} />
            <h2 className="text-[20px] font-semibold text-brown lg:text-[25px]">
              {solutions.eyebrow}
            </h2>
          </div>
          <p className="mt-2 max-w-[520px] text-[13px] leading-relaxed text-ink lg:text-[14px]">
            {solutions.body}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Kartu keluarga */}
          <Reveal className="overflow-hidden rounded-[14px] border border-cream bg-white shadow-[0_2px_18px_rgba(79,46,30,0.07)]">
            <div className="relative aspect-63/30">
              <Image
                src={family.image}
                alt="Kebutuhan roti untuk keluarga Anda"
                fill
                sizes="(max-width:1024px) 92vw, 630px"
                className="object-cover"
              />
              <h3 className="absolute bottom-5 left-6 max-w-[70%] text-[20px] leading-tight font-semibold text-white drop-shadow-md lg:text-[25px]">
                {family.title.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h3>
            </div>
            <div className="flex items-center justify-center gap-5 px-6 py-6">
              <Link
                href={family.actions[0].href}
                className="flex h-[46px] items-center gap-2.5 rounded-full bg-navy px-6 text-[14px] text-white transition-colors duration-200 hover:bg-navy-deep lg:text-[16px]"
              >
                <CartIcon />
                {family.actions[0].label}
              </Link>
              <span className="h-8 w-px bg-line/60" />
              <Link
                href={family.actions[1].href}
                className="flex h-[46px] items-center gap-2.5 rounded-full bg-gold px-6 text-[14px] text-white transition-[filter] duration-200 hover:brightness-[1.06] lg:text-[16px]"
              >
                <WhatsAppIcon />
                {family.actions[1].label}
              </Link>
            </div>
          </Reveal>

          {/* Kartu bisnis */}
          <Reveal delay={0.08} className="overflow-hidden rounded-[14px] border border-cream bg-white shadow-[0_2px_18px_rgba(79,46,30,0.07)]">
            <div className="relative aspect-63/30">
              <Image
                src={business.image}
                alt="Solusi kebutuhan roti untuk bisnis Anda"
                fill
                sizes="(max-width:1024px) 92vw, 630px"
                className="object-cover"
              />
              <h3 className="absolute top-5 left-6 max-w-[62%] text-[20px] leading-tight font-semibold text-white drop-shadow-md lg:text-[25px]">
                {business.title.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h3>
            </div>
            <div className="flex items-center justify-center px-6 py-6">
              <a
                href={business.action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[46px] items-center gap-2.5 rounded-full bg-brown px-6 text-[14px] text-white transition-[filter] duration-200 hover:brightness-110 lg:text-[16px]"
              >
                <GlobeIcon />
                {business.action.label}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
