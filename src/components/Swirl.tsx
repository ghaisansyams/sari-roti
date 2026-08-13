import Image from "next/image";

/** Ikon pusaran emas khas Sari Roti — dipakai sebagai bullet heading & watermark. */
export function Swirl({
  size = 25,
  className = "",
  priority = false,
}: {
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/img/swirl.png"
      alt=""
      aria-hidden
      width={size}
      height={size}
      priority={priority}
      style={{ width: size, height: size }}
      className={`shrink-0 self-start select-none ${className}`}
    />
  );
}

/** Versi besar & samar untuk latar section. */
export function SwirlWatermark({
  className = "",
  size = 360,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src="/img/swirl.png"
      alt=""
      aria-hidden
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`pointer-events-none absolute -z-10 select-none ${className}`}
    />
  );
}
