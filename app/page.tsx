
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import AboutSection from "@/components/landing/AboutSection";
import BuySection from "@/components/landing/BuySection";
import ClosingSection from "@/components/landing/ClosingSection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070735] text-white">
      <Navbar />
      <Hero />
      <AboutSection />
      <BuySection />
      <ClosingSection />
      <Footer />
    </main>
  );
}
