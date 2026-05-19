import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#060B18" }}>
      <Navbar />
      <Hero />
      <Problem />
      <Services />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
