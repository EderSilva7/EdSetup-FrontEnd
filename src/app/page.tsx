import Comparison from "@/components/Comparision";
import CTA from "@/components/CTA";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";


export default function Page() {
  return (
    <div className="w-full min-h-screen bg-[#0C0F1A] text-white">
      <Hero />
      <Features />
      <Comparison />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
