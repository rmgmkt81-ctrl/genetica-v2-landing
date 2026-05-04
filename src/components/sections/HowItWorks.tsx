"use client";

import { motion } from "framer-motion";
import { UserPlus, Pipette, FileSearch, Building2, Beaker, FileCheck2 } from "lucide-react";
import { useFlavor } from "@/context/LandingFlavorContext";

const patientSteps = [
  {
    icon: UserPlus,
    title: "1. Consulta de orientación",
    description: "Evaluamos tu caso clÍnico de forma humana y clara para recomendarte el estudio adecuado.",
  },
  {
    icon: Pipette,
    title: "2. Toma de muestra",
    description: "Un proceso rápido e indoloro. Extraemos la muestra en nuestras instalaciones seguras.",
  },
  {
    icon: FileSearch,
    title: "3. Resultados precisos",
    description: "Recibe un diagnóstico detallado con tecnología de punta para mejores decisiones clínicas.",
  },
];

const specialistSteps = [
  {
    icon: Building2,
    title: "1. Logística de recolección",
    description: "Coordinamos el acopio seguro de muestras directamente en tus instalaciones médicas.",
  },
  {
    icon: Beaker,
    title: "2. Secuenciación Molecular",
    description: "Proceso riguroso bajo estrictos protocolos de control de calidad y precisión.",
  },
  {
    icon: FileCheck2,
    title: "3. Entrega de Bioinformática",
    description: "Reportes estructurados entregados a tiempo para que ofrezcas certeza a tus pacientes.",
  },
];

export default function HowItWorks() {
  const { flavor } = useFlavor();
  const steps = flavor === "patient" ? patientSteps : specialistSteps;

  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-white relative overflow-hidden transition-colors duration-500">
      <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-3xl z-0" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6"
          >
            Claridad en cada proceso
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground-muted"
          >
            {flavor === "patient" 
              ? "Hemos simplificado la ruta clínica para acompañarte desde tu primera duda hasta el resultado final."
              : "Infraestructura B2B optimizada para garantizar la cadena de custodia y los tiempos de respuesta."}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector line for desktop with loop pulse */}
          <div className="hidden md:block absolute top-[4rem] left-[10%] right-[10%] h-px z-[-1]">
            <motion.div 
              animate={{ 
                background: [
                  "linear-gradient(90deg, transparent 0%, rgba(var(--primary), 0.2) 50%, transparent 100%)",
                  "linear-gradient(90deg, transparent 50%, rgba(var(--primary), 0.5) 100%, transparent 150%)"
                ] 
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="w-full h-full border-t border-dashed border-primary/30"
            />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={index + flavor} // Force re-render on flavor change
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              {/* Looping icon container */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: index * 0.8, ease: "easeInOut" }}
                className="w-32 h-32 rounded-[2.5rem] bg-white border border-background-soft shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] flex items-center justify-center mb-8 relative group"
              >
                <div className="absolute inset-0 bg-primary/0 rounded-[2.5rem] transition-colors group-hover:bg-primary/5" />
                <step.icon className="w-10 h-10 text-accent" strokeWidth={1.5} />
              </motion.div>
              
              <h3 className="text-2xl font-serif font-semibold text-foreground mb-4">
                {step.title}
              </h3>
              <p className="text-foreground-muted">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
