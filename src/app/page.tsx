import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Solutions } from "@/components/Solutions";
import { Investor } from "@/components/Investor";
import { Partner } from "@/components/Partner";
import { Careers } from "@/components/Careers";
import { News } from "@/components/News";
import { Footer } from "@/components/Footer";

export default function Beranda() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Solutions />
        <Investor />
        <Partner />
        <Careers />
        <News />
      </main>
      <Footer />
    </>
  );
}
