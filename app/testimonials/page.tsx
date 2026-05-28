import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import Testimonials from "@/components/Testimonials";

export const metadata = {
  title: "Customer Reviews | Lazos Auto Repair — Boynton Beach",
  description: "Read what our customers say about Lazos Auto Repair. Honest, efficient, and the best auto service in Boynton Beach, FL.",
};

export default function TestimonialsPage() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Navbar />
      <BackgroundPaths
        title="Client Reviews"
        subtitle="Real words from real Boynton Beach drivers who trust Lazos Auto Repair with their vehicles."
        ctaText="Book an Appointment"
        ctaHref="tel:5613501956"
      />
      <Testimonials />
      <Footer />
    </main>
  );
}
