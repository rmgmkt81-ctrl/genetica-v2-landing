"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { useFlavor } from "@/context/LandingFlavorContext";

const patientTestimonials = [
  {
    quote: "Saber con certeza el riesgo genético nos dio la tranquilidad que necesitábamos antes de formar una familia. El equipo fue increíblemente humano.",
    author: "María Fernández",
    role: "Paciente Preventiva",
  },
  {
    quote: "Me explicaron resultados muy complejos de forma sencilla y directa. Nunca me sentí un número más; se nota la empatía en cada consulta.",
    author: "Lucía Gómez",
    role: "Secuenciación Clínica",
  },
  {
    quote: "El trato que recibimos desde que agendamos la cita hasta la entrega de resultados fue excepcional. Son grandes profesionales.",
    author: "Familia Robles",
    role: "Diagnóstico Prenatal",
  }
];

const specialistTestimonials = [
  {
    quote: "La precisión y velocidad de sus paneles moleculares ha mejorado radicalmente los tiempos de respuesta para los pacientes de mi propia clínica.",
    author: "Dr. Roberto Silva",
    role: "Oncólogo Médico",
  },
  {
    quote: "Colaborar con su red de laboratorios nos ha permitido escalar nuestros diagnósticos sin sacrificar rigor ni estándares de calidad.",
    author: "Dra. Jiménez",
    role: "Directora de Clínica",
  },
  {
    quote: "Servicio impecable en maquila. La logística de muestras y entrega de paneles bioinformáticos está a la altura de laboratorios globales.",
    author: "Laboratorios Gamma",
    role: "Partner B2B",
  }
];

export default function TestimonialCarousel() {
  const { flavor } = useFlavor();
  const activeTestimonials = flavor === "patient" ? patientTestimonials : specialistTestimonials;

  return (
    <section className="py-16 md:py-24 bg-background-soft border-y border-background-soft overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6">
            Logros clínicos medibles
          </h2>
          <p className="text-foreground-muted">
            {flavor === "patient" 
              ? "Historias reales de familias que encontraron respuestas con nosotros."
              : "Casos de éxito de la red médica que deposita su confianza en nuestra infraestructura."}
          </p>
        </motion.div>

        {/* Improved Testimonial Cards Layout - standard h-full with flex columns */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={flavor}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activeTestimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col h-full bg-white p-10 rounded-[2rem] shadow-sm border border-background-soft/50 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-6 text-accent">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                
                {/* Flex grow on the quote container to push author cleanly to the bottom */}
                <div className="flex-grow flex items-center mb-8">
                  <p className="text-lg text-foreground font-serif italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                
                <div className="mt-auto border-t border-background-soft pt-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-primary tracking-tight">{t.author}</p>
                    <p className="text-sm text-foreground-muted">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
