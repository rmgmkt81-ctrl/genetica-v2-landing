"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useFlavor } from "@/context/LandingFlavorContext";
import { Activity, ShieldAlert, Dna, ClipboardList } from "lucide-react";
import { Card, CardContent, CardTitle, CardDescription, CardHeader } from "@/components/ui/card";

const patientServices = [
  {
    title: "Diagnóstico Prenatal",
    description: "Certeza en la salud de tu bebé desde las primeras semanas de gestación.",
    icon: Dna,
  },
  {
    title: "Prevención Oncológica",
    description: "Identificación de riesgos hereditarios para prevenir el desarrollo de cáncer.",
    icon: ShieldAlert,
  },
];

const specialistServices = [
  {
    title: "Maquila de Pruebas",
    description: "Servicio externalizado para clínicas que buscan procesar paneles genéticos complejos.",
    icon: Activity,
  },
  {
    title: "Consultoría y 2nd Opinion",
    description: "Interpretación especializada de resultados genéticos ambiguos para su práctica.",
    icon: ClipboardList,
  },
];

export default function Hero() {
  const { flavor, setFlavor } = useFlavor();
  const activeServices = flavor === "patient" ? patientServices : specialistServices;

  return (
    <section className="relative pt-32 pb-40 overflow-hidden bg-background transition-colors duration-500 min-h-screen flex flex-col justify-center">
      {/* Dynamic Mesh Gradients Background */}
      <AnimatePresence mode="wait">
        {flavor === "patient" ? (
          <motion.div
            key="mesh-patient"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0 overflow-hidden"
          >
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-secondary/20 blur-[120px] rounded-full mix-blend-multiply animate-pulse" />
            <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-accent/20 blur-[120px] rounded-full mix-blend-multiply" />
            <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] bg-primary/10 blur-[120px] rounded-full mix-blend-multiply" />
          </motion.div>
        ) : (
          <motion.div
            key="mesh-specialist"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0 overflow-hidden"
          >
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-500/20 blur-[120px] rounded-full mix-blend-multiply animate-pulse" />
            <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-cyan-400/20 blur-[120px] rounded-full mix-blend-multiply" />
            <div className="absolute bottom-[-10%] left-[20%] w-[70%] h-[70%] bg-primary/20 blur-[140px] rounded-full mix-blend-multiply" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col items-center">
        
        {/* Toggle Switch inside Hero */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/40 backdrop-blur-xl border border-white/50 p-1.5 rounded-full inline-flex shadow-xl shadow-primary/5 mb-12"
        >
          <button
            onClick={() => setFlavor("patient")}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
              flavor === "patient"
                ? "bg-primary text-white shadow-md scale-100"
                : "text-foreground-muted hover:text-primary hover:bg-white/50 scale-95"
            }`}
          >
            Para Familias (Pacientes)
          </button>
          <button
            onClick={() => setFlavor("specialist")}
            className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
              flavor === "specialist"
                ? "bg-secondary text-white shadow-md scale-100"
                : "text-foreground-muted hover:text-secondary hover:bg-white/50 scale-95"
            }`}
          >
            Para Especialistas (B2B)
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center w-full mb-20">
          {/* Text Content */}
          <div className="flex flex-col items-start gap-6 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={flavor}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-start gap-6"
              >
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-primary drop-shadow-sm">
                  {flavor === "patient" ? (
                    <>
                      Una muestra, <br className="hidden md:block"/> 
                      <span className="text-foreground">certeza para<br className="hidden md:block"/> toda la vida</span>
                    </>
                  ) : (
                    <>
                      Precisión clínica, <br className="hidden md:block"/> 
                      <span className="text-foreground">infraestructura<br className="hidden md:block"/> de primer nivel</span>
                    </>
                  )}
                </h1>
                
                <p className="text-lg text-foreground-muted md:text-xl max-w-md bg-white/30 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-sm">
                  {flavor === "patient" 
                    ? "Diagnósticos genéticos precisos con el respaldo clínico y el trato humano que tú y tu familia merecen."
                    : "Soluciones de maquila y secuenciación molecular diseñadas para infundir certeza en su práctica clínica diaria."
                  }
                </p>
              </motion.div>
            </AnimatePresence>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto"
            >
              <Button size="lg" asChild className="w-full sm:w-auto bg-primary text-white hover:scale-105 transition-transform duration-300 text-base shadow-xl shadow-primary/20 border-none">
                <Link href="/agendar-estudio">Agendar Estudio</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-base hover:scale-105 transition-transform duration-300 bg-white/40 backdrop-blur-md border-primary/20 hover:bg-white/60">
                <Link href="/especialidades">Conocer Especialidades</Link>
              </Button>
            </motion.div>
          </div>

          {/* Image / Hero Visual Frost Glass Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full aspect-square md:aspect-[4/5] lg:aspect-square flex justify-end p-4 bg-white/20 backdrop-blur-2xl rounded-[3rem] border border-white/40 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]"
          >
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={flavor}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Image 
                    src={flavor === "patient" ? "/images/hero_medical_family.png" : "/images/hero_medical_lab.png"}
                    alt={flavor === "patient" ? "Familia recibiendo consulta" : "Laboratorio genetico molecular"}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Overlapping Service Cards (Glassmorphism) pulled up into Hero */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={flavor + "-cards"}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid md:grid-cols-2 gap-6 lg:gap-8 w-full"
            >
              {activeServices.map((service, index) => (
                <Card key={index} className="group transition-all duration-500 bg-white/60 backdrop-blur-xl border border-white/60 shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:bg-white/80 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <CardHeader className="pb-4 relative z-10">
                    <div className="w-14 h-14 rounded-[1.2rem] bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-500 text-primary border border-primary/10">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-2xl text-foreground font-serif tracking-tight">{service.title}</CardTitle>
                    <CardDescription className="text-base text-foreground-muted/90 h-12">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10 pt-2">
                    <Button variant="link" className="p-0 h-auto text-primary font-medium group-hover:translate-x-2 transition-transform duration-300">
                      Descubrir panel &rarr;
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
      </div>
    </section>
  );
}
