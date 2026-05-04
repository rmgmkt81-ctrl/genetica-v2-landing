"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, Stethoscope, Microscope } from "lucide-react";

const baseItems = [
  { id: 1, icon: ShieldCheck, text: "Acreditados Internacionalmente" },
  { id: 2, icon: Award, text: "Tiempos de entrega récord" },
  { id: 3, icon: Stethoscope, text: "Red médica de excelencia" },
  { id: 4, icon: Microscope, text: "Tecnología de última generación" },
];

const trustItems = [...baseItems, ...baseItems.map(item => ({...item, id: item.id + 4}))];

export default function TrustBar() {
  return (
    <section className="py-10 bg-primary relative overflow-hidden flex items-center justify-center">
      {/* Luxury glow effect behind the bar */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/40 via-primary to-primary opacity-80" />
      
      <div className="absolute left-0 w-32 h-full bg-gradient-to-r from-primary to-transparent z-10" />
      <div className="absolute right-0 w-32 h-full bg-gradient-to-l from-primary to-transparent z-10" />

      <div className="w-full relative z-0 flex">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
          className="flex whitespace-nowrap min-w-fit"
        >
          {trustItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 px-12 group"
            >
              <item.icon className="w-8 h-8 text-accent drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" strokeWidth={1.5} />
              <span className="text-base font-medium tracking-wide text-white uppercase opacity-90 group-hover:opacity-100 transition-opacity">
                {item.text}
              </span>
              <span className="w-2 h-2 rounded-full bg-white/20 ml-12" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
