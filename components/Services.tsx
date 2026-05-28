"use client";
/* eslint-disable @next/next/no-img-element */

import { motion } from "framer-motion";
import { Phone, Calendar, Car, Wrench, Settings, Tractor } from "lucide-react";
import lazosHeavyImage from "../assets/Lazos image.png";
import lazosAgricultureImage from "../assets/lazos 2.png";

const categories = [
  {
    icon: Car,
    title: "Automotive Services",
    description:
      "Our full-service automotive shop handles everything your car needs — from engine diagnostics and brake repairs to transmission service and electrical work. We service all makes and models, foreign and domestic, using brand-name parts backed by a 1-year warranty.",
    bulletPoints: [
      "Engine Diagnostics & Repair",
      "Brake Inspection & Replacement",
      "Transmission Service",
      "Oil Changes & Tune-Ups",
      "Electrical System Repairs",
      "AC & Heating Systems",
    ],
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(59,130,246,0.25)",
    flip: false,
  },
  {
    icon: Wrench,
    title: "Auto Maintenance",
    description:
      "Stay ahead of costly repairs with our comprehensive maintenance programs tailored to your vehicle's make, model, and mileage. Our ASE-certified technicians follow manufacturer-recommended schedules to keep your vehicle running safely and efficiently for years to come.",
    bulletPoints: [
      "Scheduled Maintenance Plans",
      "Fluid Flushes & Replacements",
      "Tire Rotation & Balancing",
      "Filter Replacements",
      "Battery Testing & Replacement",
      "Multi-Point Vehicle Inspections",
    ],
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
    gradient: "from-indigo-500 to-violet-600",
    glow: "rgba(99,102,241,0.25)",
    flip: true,
  },
  {
    icon: Settings,
    title: "Heavy Equipment Repairs",
    description:
      "Downtime costs money. Our technicians specialize in heavy-duty diesel and equipment repairs that get your fleet back on the road fast. We handle everything from routine service to complex overhauls on trucks, forklifts, generators, and industrial machinery.",
    bulletPoints: [
      "Diesel Engine Overhauls",
      "Hydraulic System Repairs",
      "Forklift & Lift Equipment",
      "Generator & Power Units",
      "Fleet Maintenance Programs",
      "Kohler Diesel Certified Service",
    ],
    image: lazosHeavyImage.src,
    gradient: "from-violet-500 to-blue-600",
    glow: "rgba(139,92,246,0.25)",
    flip: false,
  },
  {
    icon: Tractor,
    title: "Agriculture & Construction Equipment Repairs",
    description:
      "We understand that agricultural and construction equipment operates under extreme conditions. Our team has the expertise and tools to service tractors, combines, excavators, skid steers, and other specialized machinery — keeping your operation running through every season.",
    bulletPoints: [
      "Tractor & Combine Service",
      "Excavator & Skid Steer Repairs",
      "PTO & Hydraulic Systems",
      "Construction Equipment Overhauls",
      "Seasonal Preparation & Tune-Ups",
      "On-Site Service Available",
    ],
    image: lazosAgricultureImage.src,
    gradient: "from-blue-600 to-indigo-500",
    glow: "rgba(59,130,246,0.25)",
    flip: true,
  },
];

function ServiceRow({ cat, index }: { cat: (typeof categories)[0]; index: number }) {
  const Icon = cat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${cat.flip ? "lg:flex-row-reverse" : "lg:flex-row"} gap-10 lg:gap-16 items-center`}
    >
      {/* Image */}
      <div className="w-full lg:w-1/2 relative group">
        <div
          className="absolute inset-0 rounded-3xl blur-[60px] opacity-30 group-hover:opacity-50 transition-opacity duration-500"
          style={{ background: `radial-gradient(ellipse at center, ${cat.glow}, transparent 70%)` }}
        />
        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <img
            src={cat.image}
            alt={cat.title}
            className="w-full h-72 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div
            className={`absolute bottom-5 left-5 w-12 h-12 bg-gradient-to-br ${cat.gradient} rounded-2xl flex items-center justify-center shadow-xl`}
          >
            <Icon size={22} className="text-white" />
          </div>
        </div>
      </div>

      {/* Text */}
      <div className="w-full lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, x: cat.flip ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
            Service {String(index + 1).padStart(2, "0")}
          </div>
          <h3 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">{cat.title}</h3>
          <p className="text-gray-400 text-base leading-relaxed mb-7">{cat.description}</p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {cat.bulletPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-gray-300 text-sm">
                <span
                  className={`w-5 h-5 bg-gradient-to-br ${cat.gradient} rounded-md flex items-center justify-center flex-shrink-0`}
                >
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>

          <motion.a
            href="tel:5613501956"
            whileHover={{ scale: 1.04, boxShadow: `0 0 40px ${cat.glow}` }}
            whileTap={{ scale: 0.97 }}
            className={`mt-8 inline-flex items-center gap-2.5 bg-gradient-to-r ${cat.gradient} text-white font-bold px-7 py-3 rounded-full shadow-lg text-sm`}
          >
            <Phone size={15} />
            Get a Free Estimate
          </motion.a>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5"
          >
            <Wrench size={12} /> What We Do
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5"
          >
            Our{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Services
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto text-lg"
          >
            From everyday maintenance to complex diesel repairs — all backed by brand-name parts and a 1-year warranty.
          </motion.p>
        </div>

        {/* Service rows */}
        <div className="space-y-24">
          {categories.map((cat, i) => (
            <ServiceRow key={cat.title} cat={cat} index={i} />
          ))}
        </div>

        {/* Schedule an Appointment CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-28 relative rounded-3xl overflow-hidden border border-blue-500/20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-indigo-900/30 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
          <div className="relative z-10 text-center px-6 py-16 md:py-20">
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              <Calendar size={12} />
              Easy Scheduling
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
              Schedule an Appointment
            </h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto mb-10">
              Call us today or stop by our shop at 633 Industrial Ave, Boynton Beach. We offer free estimates on all services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:5613501956"
                whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(59,130,246,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-full shadow-2xl shadow-blue-500/30"
              >
                <Phone size={20} />
                Call (561) 350-1956
              </motion.a>
              <motion.a
                href="https://www.google.com/maps?cid=8040720014766001698"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 border-2 border-white/25 hover:border-white/50 text-white font-bold text-lg px-10 py-4 rounded-full backdrop-blur-sm transition-colors"
              >
                Get Directions
              </motion.a>
            </div>
            <p className="text-gray-600 text-sm mt-8">Mon – Sat &nbsp;·&nbsp; 8:00 AM – 5:00 PM &nbsp;·&nbsp; Walk-ins Welcome</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
