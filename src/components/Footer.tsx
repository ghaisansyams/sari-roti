import Image from "next/image";
import Link from "next/link";
import { footer } from "@/lib/content";
import { Swirl } from "./Swirl";

const socials = [
  {
    name: "Facebook",
    path: "M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.3 0-1.3-.1-2.45-.1-2.4 0-4.05 1.5-4.05 4.2v2.2H7.5V13h2.7v8h3.3z",
  },
  {
    name: "TikTok",
    path: "M16.5 3h-2.7v11.4a2.3 2.3 0 11-2.3-2.3c.24 0 .47.04.7.11V9.4a5.4 5.4 0 102 4.2V8.5a5.6 5.6 0 003.3 1.07V6.8A3.2 3.2 0 0116.5 3z",
  },
  {
    name: "Instagram",
    path: "M12 3.8c2.67 0 2.99.01 4.04.06 2.71.12 3.98 1.4 4.1 4.1.05 1.05.06 1.37.06 4.04s-.01 2.99-.06 4.04c-.12 2.7-1.38 3.98-4.1 4.1-1.05.05-1.36.06-4.04.06s-2.99-.01-4.04-.06c-2.72-.13-3.98-1.4-4.1-4.1C3.81 14.99 3.8 14.67 3.8 12s.01-2.99.06-4.04c.12-2.7 1.39-3.98 4.1-4.1C9.01 3.81 9.33 3.8 12 3.8zm0 3.68a4.52 4.52 0 100 9.04 4.52 4.52 0 000-9.04zm0 7.46a2.94 2.94 0 110-5.88 2.94 2.94 0 010 5.88zm4.7-7.64a1.06 1.06 0 100 2.12 1.06 1.06 0 000-2.12z",
  },
  {
    name: "YouTube",
    path: "M21.1 8.2a2.4 2.4 0 00-1.7-1.7C17.9 6.1 12 6.1 12 6.1s-5.9 0-7.4.4a2.4 2.4 0 00-1.7 1.7C2.5 9.7 2.5 12 2.5 12s0 2.3.4 3.8a2.4 2.4 0 001.7 1.7c1.5.4 7.4.4 7.4.4s5.9 0 7.4-.4a2.4 2.4 0 001.7-1.7c.4-1.5.4-3.8.4-3.8s0-2.3-.4-3.8zM10.1 14.9V9.1l4.9 2.9-4.9 2.9z",
  },
  {
    name: "LinkedIn",
    path: "M6.9 8.4H3.6V21h3.3V8.4zM5.25 3a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM21 13.8c0-3.4-1.8-5-4.2-5-1.95 0-2.82 1.07-3.3 1.83V8.4H10.2V21h3.3v-6.6c0-1.5.72-2.4 1.95-2.4 1.16 0 1.8.8 1.8 2.4V21H21v-7.2z",
  },
];

export function Footer() {
  return (
    <footer className="mt-auto">
      {/* Blok utama navy */}
      <div className="bg-navy">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 lg:grid-cols-[1fr_1fr_1fr] lg:gap-16 lg:px-[60px] lg:py-14">
          <div>
            <Image
              src="/img/logo-sariroti.png"
              alt="Sari Roti Group"
              width={116}
              height={63}
              className="h-[56px] w-auto"
            />
            <p className="mt-5 max-w-[340px] text-[14px] leading-relaxed text-white/90">
              {footer.about}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <Swirl size={22} />
              <h3 className="text-[18px] font-semibold text-gold">Menu</h3>
            </div>
            <div className="mt-3 h-px w-full bg-gold/70" />
            {/* Dua kolom terpisah agar urutannya turun ke bawah, bukan menyamping */}
            <div className="mt-5 grid grid-cols-2 gap-x-6">
              {footer.menu.map((column, i) => (
                <div key={i} className="flex flex-col gap-3">
                  {column.map((label) => (
                    <Link
                      key={label}
                      href="#"
                      className="text-[14px] text-white/90 transition-colors duration-200 hover:text-gold"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <Swirl size={22} />
              <h3 className="text-[18px] font-semibold text-gold">Kontak Kami:</h3>
            </div>
            <div className="mt-3 h-px w-full bg-gold/70" />
            <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-8 gap-y-1">
              <div>
                <p className="text-[14px] text-white/90">
                  {footer.contact.whatsapp.label}
                </p>
                <a
                  href={`https://wa.me/62${footer.contact.whatsapp.value.replace(/^0/, "")}`}
                  className="text-[14px] font-semibold text-gold"
                >
                  {footer.contact.whatsapp.value}
                </a>
              </div>
              <div className="min-w-0">
                <p className="text-[14px] text-white/90">
                  {footer.contact.email.label}
                </p>
                <a
                  href={`mailto:${footer.contact.email.value}`}
                  className="text-[14px] font-semibold break-words text-gold"
                >
                  {footer.contact.email.value}
                </a>
              </div>
            </div>
            <div className="mt-5 space-y-1">
              {footer.contact.sites.map((s) => (
                <a
                  key={s}
                  href={`https://${s}`}
                  className="block text-[14px] text-white/90 transition-colors duration-200 hover:text-gold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bar media sosial */}
      <div className="bg-navy-deep">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-5 sm:flex-row lg:px-[60px]">
          <div className="flex items-center gap-2.5">
            <Swirl size={22} />
            <span className="text-[15px] text-white lg:text-[18px]">
              {footer.socialLabel}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href="#"
                aria-label={s.name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform duration-200 hover:scale-110"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-navy-deep">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bar bawah emas */}
      <div className="bg-gold">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-5 py-3.5 text-center sm:flex-row sm:text-left lg:px-[60px]">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-1">
            {footer.legal.map((l) => (
              <Link
                key={l}
                href="#"
                className="text-[13px] text-navy transition-opacity duration-200 hover:opacity-70 lg:text-[14px]"
              >
                {l}
              </Link>
            ))}
          </div>
          <p className="text-[13px] text-navy lg:text-[14px]">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
