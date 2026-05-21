"use client";

import { useState } from "react";
import { CheckoutModal } from "@/components/ui/CheckoutModal";
import { motion } from "framer-motion";
import { PackageOpen, Dna, MailCheck, Smartphone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const steps = [
  {
    icon: PackageOpen,
    title: "1. Adquiere tu Test",
    desc: "Cómpralo en tu red de farmacias de confianza o pídelo a domicilio directo desde nuestra web."
  },
  {
    icon: Dna,
    title: "2. Toma tu muestra",
    desc: "Un hisopado bucal indoloro que te tomará menos de 2 minutos realizar cómodamente en tu hogar."
  },
  {
    icon: MailCheck,
    title: "3. Envíalo de vuelta",
    desc: "Empaca el hisopo y mételo en la bolsa de correo prepagada incluida. ¡Nosotros cubrimos el envío!"
  },
  {
    icon: Smartphone,
    title: "4. Revisa tu app",
    desc: "En 2-3 semanas, visualiza tus reportes de prevención encriptados corporativamente en tu celular."
  }
];

export default function TestiGo() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <section id="testi-go" className="py-20 md:py-24 bg-gradient-to-b from-white to-secondary/5 relative overflow-hidden">
      {/* Background aesthetics using Institutional Purple (Secondary) */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        

        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6"
        >
          Descubre <span className="text-secondary bg-clip-text">Testi-Go</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto mb-16"
        >
          Tu bienestar genético, ahora al alcance de tu buzón. Conoce tus predisposiciones heridatarias y de nutrición sin pisar un consultorio.
        </motion.p>

        {/* Steps Glassmorphism Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + (idx * 0.1) }}
            >
              <Card className="h-full bg-white/40 backdrop-blur-xl border border-white/60 shadow-glass group hover:bg-white/70 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 text-secondary border border-secondary/20 shadow-sm">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-xl text-primary mb-3">{step.title}</h3>
                  <p className="text-foreground-muted text-sm leading-relaxed">{step.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-center"
        >
           {/* 
           <Button size="lg" onClick={() => setIsCheckoutOpen(true)} className="bg-secondary text-white hover:bg-secondary/90 shadow-xl shadow-secondary/30 rounded-full px-10 py-6 text-lg tracking-wide border border-white/20 w-full sm:w-auto">
             Comprar con Tarjeta
           </Button>
           */}
           <Button size="lg" asChild className="bg-secondary text-white hover:bg-secondary/90 shadow-xl shadow-secondary/30 rounded-full px-12 py-6 text-lg tracking-wide border border-white/20 w-full sm:w-auto text-center">
             <Link href="https://wa.me/+523322576045?text=Hola,%20quiero%20comprar%20un%20kit%20Testi-Go%20y%20pagar%20por%20transferencia." target="_blank" rel="noopener noreferrer">
              Comprar por WhatsApp
             </Link>
           </Button>
        </motion.div>
      </div>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </section>
  );
}
