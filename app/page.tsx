import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import HomeTeaser from "@/components/HomeTeaser";
import WhyChooseUs from "@/components/WhyChooseUs";
import HomeTestimonials from "@/components/HomeTestimonials";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Navbar />
      <Hero />
      <HomeTeaser />
      <WhyChooseUs />
      <HomeTestimonials />
      <Footer />
    </main>
  );
}
