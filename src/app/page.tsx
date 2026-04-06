import Navbar from "@/components/Navbar";
import DynamicHeroSequence from "@/components/DynamicHeroSequence";
import Showcase from "@/components/Showcase";
import About from "@/components/About";
import Amenities from "@/components/Amenities";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <DynamicHeroSequence />
      <Showcase />
      <About />
      <Amenities />
      <CTASection />
      <Footer />
    </main>
  );
}
