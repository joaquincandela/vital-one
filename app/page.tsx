import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/HeroV2";
import TrustBar from "@/components/sections/TrustBar";
import Products from "@/components/sections/Products";
import Benefits from "@/components/sections/Benefits";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";
import FloatingWhatsapp from "@/components/layout/FloatingWhatsapp";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Products />
      <Benefits />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <FAQ />
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}

