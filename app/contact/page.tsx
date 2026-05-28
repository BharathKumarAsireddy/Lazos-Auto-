import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Contact Us | Lazos Auto Repair — Boynton Beach",
  description: "Visit Lazos Auto Repair at 633 Industrial Ave, Boynton Beach, FL or call (561) 350-1956. Open Mon–Sat 8am–5pm. Free estimates on all services.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Navbar />
      <BackgroundPaths
        title="Contact Us"
        subtitle="Give us a call, send an email, or swing by the shop — we'd love to take a look at your vehicle."
        ctaText="Call (561) 350-1956"
        ctaHref="tel:5613501956"
      />
      <Contact />
      <Footer />
    </main>
  );
}
