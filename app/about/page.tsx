import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";

export const metadata = {
  title: "About Us | Lazos Auto Repair — Boynton Beach",
  description: "Family-owned auto repair shop with decades of experience. ASE-certified mechanics serving Boynton Beach, FL. Honest, transparent, and reliable.",
};

export default function AboutPage() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Navbar />
      <BackgroundPaths
        title="About Us"
        subtitle="A family-owned shop built on trust, reliability, and quality craftsmanship — serving Boynton Beach for decades."
        ctaText="Our Services"
        ctaHref="/services"
      />
      <About />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
