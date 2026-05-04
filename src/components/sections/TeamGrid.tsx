"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Dr. Rafael Aguirre Guillén, MSc.",
    role: "Medico Genetista / Director General",
    image: "/images/doc_carlos.png",
  },
  {
    name: "Dr. en C. Cesar Monterrubio Ledezma",
    role: "Doctorado en Genética Humana",
    image: "/images/doc_carlos.png",
  },
  {
    name: "Dr. Israel Sánchez Gómez",
    role: "Doctor en Biotecnología Médica y Farmacéutica",
    image: "/images/doc_carlos.png",
  },
  {
    name: "Dr. en C. Ulises Rodriguez Machuca",
    role: "Doctorado en Genética Humana",
    image: "/images/doc_carlos.png",
  },
];

export default function TeamGrid() {
  return (
    <section id="equipo" className="py-16 md:py-24 bg-background px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-6 mx-auto">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6"
            >
              Expertos empáticos
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-foreground-muted mx-auto"
            >
              Comprendemos plenamente que detrás de cada muestra hay una historia. Nuestro equipo está conformado por profesionales altamente certificados que te hablarán siempre con claridad y humanidad.
            </motion.p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="group flex flex-col"
            >
              <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6 bg-secondary/5">
                <Image 
                  src={member.image} 
                  alt={member.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="text-xl font-semibold font-serif text-primary group-hover:text-secondary transition-colors">
                {member.name}
              </h3>
              <p className="text-foreground-muted">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
