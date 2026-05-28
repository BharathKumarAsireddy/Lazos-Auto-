import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import Services from "@/components/Services";

export const metadata = {
  title: "Our Services | Lazos Auto Repair — Boynton Beach",
  description: "Full-service auto repair including oil changes, brake repairs, diesel engine specialist, engine diagnostics, and heavy equipment repair. Free estimates. Call (561) 350-1956.",
};

export default function ServicesPage() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Navbar />
      <BackgroundPaths
        title="Our Services"
        subtitle="From everyday oil changes to complex diesel engine overhauls — all backed by brand-name parts and a 1-year warranty."
        ctaText="Get a Free Estimate"
        ctaHref="tel:5613501956"
      />
      <Services />
      <Footer />
    </main>
  );
}
