"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "¿Necesito orden médica para realizarme un estudio?",
    a: "Para la mayoría de los estudios preventivos no es estrictamente necesaria, pero la recomendamos ampliamente para asegurar que el panel elegido sea el correcto para tus antecedentes. Contamos con médicos genetistas que pueden orientarte clínica y éticamente antes de la prueba.",
  },
  {
    q: "¿Cuánto tiempo tardan los resultados?",
    a: "Depende del grado de complejidad de la secuenciación. Paneles básicos pueden estar en 7-10 días hábiles, mientras que secuenciaciones completas de exoma pueden tardar de 3 a 5 semanas.",
  },
  {
    q: "¿Manejan confidencialidad con la información genética?",
    a: "Absoluta. Seguimos normativas internacionales de protección de datos de salud (HIPAA-compliant en arquitectura). Tu información jamás es compartida con terceros sin tu consentimiento expreso.",
  },
  {
    q: "Soy especialista, ¿tienen un portal para médicos referidores?",
    a: "Sí, contamos con un programa B2B completo que incluye recolección de muestras en tu clínica, portal de resultados en línea y soporte directo con director médico de laboratorio.",
  }
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-primary mb-6">
            Preguntas Frecuentes
          </h2>
          <p className="text-foreground-muted">
            Resolvemos tus principales inquietudes con absoluta transparencia.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`border rounded-3xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-background-soft border-transparent shadow-sm' : 'border-background-soft bg-white'}`}
              >
                <button
                  className="w-full text-left px-8 py-6 flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="font-semibold text-foreground pr-8 text-lg">{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-secondary/10 text-secondary'}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-8 pb-6 text-foreground-muted">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
