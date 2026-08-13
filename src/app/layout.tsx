import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sari Roti — Rotinya Indonesia",
  description:
    "Sari Roti menghadirkan roti berkualitas dengan cita rasa terbaik untuk menemani setiap momen keluarga Indonesia.",
  // Proyek portofolio, bukan situs resmi PT Nippon Indosari Corpindo Tbk.
  // Dibuat noindex agar tidak muncul di hasil pencarian menyaingi situs aslinya.
  // Hapus baris ini kalau memang ingin diindeks.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${poppins.variable} h-full`}>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
