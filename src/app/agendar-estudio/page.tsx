"use client";

import Link from "next/link";
import { ArrowLeft, CalendarCheck, Clock, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AgendarEstudio() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");

  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:30 PM"];

  return (
    <main className="min-h-screen bg-background-soft flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background-soft to-background border-t">
      <div className="max-w-4xl w-full bg-white/70 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-14 shadow-2xl relative overflow-hidden border border-white/50">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] z-0 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-12">
          
          {/* Header Info */}
          <div className="md:w-1/3 flex flex-col border-b md:border-b-0 md:border-r border-background-soft pb-8 md:pb-0 md:pr-8">
            <Link href="/" className="inline-flex items-center text-sm font-medium text-foreground-muted hover:text-primary transition-colors mb-12">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Inicio
            </Link>
            
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 text-primary shadow-sm border border-primary/10">
              <CalendarCheck className="w-7 h-7" />
            </div>
            
            <h1 className="font-serif text-3xl font-semibold text-foreground mb-4">
              Agendar Estudio
            </h1>
            <p className="text-foreground-muted mb-6 text-sm">
              Seleccione la disponibilidad en el calendario o inicie el funnel de evaluación médica.
            </p>

            <div className="space-y-3 mt-auto">
              <div className="flex items-center text-sm text-foreground-muted">
                <Clock className="w-4 h-4 mr-2 text-accent" />
                Consulta de 45 min
              </div>
              <div className="flex items-center text-sm text-foreground-muted">
                <CheckCircle2 className="w-4 h-4 mr-2 text-primary" />
                Confirmación automática
              </div>
            </div>
          </div>

          {/* Logic Area */}
          <div className="md:w-2/3">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="font-semibold text-lg text-primary mb-4">1. Tipo de Servicio</h3>
                  <button 
                    onClick={() => { setSelectedService("Preventivo"); setStep(2); }}
                    className="w-full text-left p-6 rounded-2xl bg-white border border-background-soft hover:border-primary/30 hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-lg text-primary group-hover:text-secondary transition-colors">Estudios Preventivos y Familiares</h3>
                    <p className="text-sm text-foreground-muted">Diagnóstico prenatal, portadores, tamiz neonatal.</p>
                  </button>
                  <button 
                    onClick={() => { setSelectedService("Oncología"); setStep(2); }}
                    className="w-full text-left p-6 rounded-2xl bg-white border border-background-soft hover:border-primary/30 hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-lg text-primary group-hover:text-secondary transition-colors">Oncología y Secuenciación</h3>
                    <p className="text-sm text-foreground-muted">Riesgo hereditario de cáncer y paneles somáticos.</p>
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-semibold text-lg text-primary">2. Disponibilidad de Fechas</h3>
                    <button onClick={() => setStep(1)} className="text-sm text-accent hover:underline">Cambiar servicio</button>
                  </div>
                  
                  {/* Cal.com / Google Calendar Embed Simulation */}
                  <div className="bg-white rounded-[2rem] border border-background-soft p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-bold text-foreground">Noviembre 2026</span>
                      <div className="flex space-x-2">
                        <div className="w-8 h-8 rounded-full bg-background-soft flex items-center justify-center cursor-pointer text-xs">&lt;</div>
                        <div className="w-8 h-8 rounded-full bg-background-soft flex items-center justify-center cursor-pointer text-xs">&gt;</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-2 mb-6">
                      {['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'].map(d => (
                        <div key={d} className="text-center text-xs font-medium text-foreground-muted">{d}</div>
                      ))}
                      {/* Fake Calendar days */}
                      {Array.from({length: 30}).map((_, i) => (
                        <div 
                          key={i} 
                          className={`aspect-square flex items-center justify-center rounded-full text-sm cursor-pointer transition-colors ${
                            i === 15 ? 'bg-primary text-white font-bold' : i < 5 ? 'text-gray-300 pointer-events-none' : 'hover:bg-primary/10 text-foreground'
                          }`}
                        >
                          {i + 1}
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-background-soft pt-6">
                      <h4 className="text-sm font-medium mb-4 text-foreground">Horarios Disponibles (Día 16)</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {timeSlots.map(time => (
                          <button key={time} onClick={() => setStep(3)} className="py-2 border border-primary/20 rounded-xl text-sm font-medium text-primary hover:bg-primary hover:text-white transition-colors">
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step-3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center h-full py-12"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-primary mb-2">¡Reserva Confirmada!</h3>
                  <p className="text-foreground-muted mb-6">
                    Tu cita para {selectedService} ha sido agendada. Recibirás un correo de confirmación y una invitación de Google Calendar.
                  </p>
                  <Link href="/" className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors">
                    Finalizar y Volver
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </main>
  );
}
