"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, ShoppingBag, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "./button";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  // Steps: 1 = Shipping, 2 = Payment Sim, 3 = Success
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const priceMXN = "2,999.00";

  const handleNext = () => setStep(2);
  
  const handlePay = () => {
    setIsProcessing(true);
    // Simulating Stripe API processing time
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 2000);
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
    }, 500); // Reset after closing animation finishes
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-primary/40 backdrop-blur-md z-[99] transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-[2rem] shadow-2xl z-[100] flex flex-col md:flex-row overflow-hidden border border-white/50"
          >
            {/* Left Side: Order Summary */}
            <div className="w-full md:w-2/5 relative bg-gradient-to-br from-background-soft to-secondary/10 p-8 flex flex-col justify-between">
              <button 
                onClick={resetAndClose} 
                className="absolute top-4 right-4 md:hidden w-8 h-8 flex items-center justify-center bg-white rounded-full text-foreground-muted shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div>
                <div className="flex items-center gap-2 text-secondary mb-8">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="font-semibold">Resumen de Orden</span>
                </div>
                
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="font-serif font-semibold text-xl text-primary mb-1">Kit Testi-Go</h3>
                    <p className="text-sm text-foreground-muted">Prueba preventíva genética</p>
                  </div>
                  <div className="font-semibold text-primary">
                    ${priceMXN}
                  </div>
                </div>

                <div className="flex justify-between items-center text-sm text-foreground-muted border-t border-b border-primary/10 py-4 mb-4">
                  <span>Envío a domicilio (FedEx)</span>
                  <span className="font-medium text-green-600">Gratis</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-6">
                  <span className="text-lg font-medium text-primary">Total MXN</span>
                  <span className="font-serif text-3xl font-bold text-primary">${priceMXN}</span>
                </div>
                
                {step < 3 && (
                  <div className="flex items-center gap-2 text-xs text-foreground-muted bg-white/60 p-3 rounded-xl border border-white">
                    <ShieldCheck className="w-4 h-4 text-secondary" />
                    <span>Transacción 100% segura. Preparado para enlazarse vía Stripe SDK.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Flow Steps */}
            <div className="w-full md:w-3/5 p-8 relative min-h-[500px]">
              <button 
                onClick={resetAndClose} 
                className="hidden md:flex absolute top-6 right-6 w-8 h-8 items-center justify-center bg-background-soft hover:bg-red-50 hover:text-red-500 rounded-full text-foreground-muted transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                {/* Step 1: Shipping Form */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full flex flex-col pt-4"
                  >
                    <h2 className="font-serif text-2xl font-semibold text-primary mb-2">Información de Envío</h2>
                    <p className="text-sm text-foreground-muted mb-6">¿A dónde enviaremos tu kit Testi-Go?</p>
                    
                    <div className="space-y-4 flex-1">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">Nombre Cómpleto</label>
                          <input type="text" className="w-full bg-background-soft border border-primary/10 rounded-xl px-4 py-2.5 outline-none focus:border-secondary transition-colors" placeholder="Ej. Ana Lilia" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">Teléfono</label>
                          <input type="tel" className="w-full bg-background-soft border border-primary/10 rounded-xl px-4 py-2.5 outline-none focus:border-secondary transition-colors" placeholder="10 dígitos" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">Dirección (Calle y Número)</label>
                        <input type="text" className="w-full bg-background-soft border border-primary/10 rounded-xl px-4 py-2.5 outline-none focus:border-secondary transition-colors" placeholder="Av. Principal 123, Col. Centro" />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2">
                          <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">Ciudad / Estado</label>
                          <input type="text" className="w-full bg-background-soft border border-primary/10 rounded-xl px-4 py-2.5 outline-none focus:border-secondary transition-colors" placeholder="Guadalajara, Jal." />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">Código Postal</label>
                          <input type="text" className="w-full bg-background-soft border border-primary/10 rounded-xl px-4 py-2.5 outline-none focus:border-secondary transition-colors" placeholder="44600" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 mt-4 border-t border-primary/10">
                      <Button onClick={handleNext} className="w-full bg-secondary text-white hover:bg-secondary/90 py-6 text-base rounded-xl transition-all shadow-md shadow-secondary/20">
                        Continuar al Pago
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Payment Simulator UI */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full flex flex-col pt-4"
                  >
                    <div className="flex items-center gap-3 mb-6 cursor-pointer text-foreground-muted hover:text-primary transition-colors w-fit" onClick={() => setStep(1)}>
                      <span className="text-sm font-medium">&larr; Volver al envío</span>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-primary mb-2">Pago Seguro</h2>
                    <p className="text-sm text-foreground-muted mb-6">Ingresa los datos para procesar la transacción.</p>
                    
                    {/* Fake Stripe Element UI Area */}
                    <div className="flex-1 space-y-4">
                      <div className="bg-background-soft border border-primary/10 rounded-2xl p-6 relative overflow-hidden">
                        {/* Simulated Stripe Card Container */}
                        <div className="absolute top-0 right-0 p-4 opacity-20">
                          <CreditCard className="w-24 h-24" />
                        </div>
                        
                        <div className="relative z-10 space-y-4">
                          <div>
                            <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">Número de Tarjeta</label>
                            <input type="text" className="w-full bg-white border border-primary/10 rounded-xl px-4 py-3 outline-none focus:border-primary/30 transition-colors font-mono tracking-widest text-sm" placeholder="•••• •••• •••• ••••" />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">Vencimiento</label>
                              <input type="text" className="w-full bg-white border border-primary/10 rounded-xl px-4 py-3 outline-none focus:border-primary/30 transition-colors font-mono text-center text-sm" placeholder="MM / AA" />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">CVC</label>
                              <input type="password" maxLength={4} className="w-full bg-white border border-primary/10 rounded-xl px-4 py-3 outline-none focus:border-primary/30 transition-colors font-mono text-center text-sm" placeholder="123" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 mt-4 border-t border-primary/10">
                      <Button 
                        onClick={handlePay} 
                        disabled={isProcessing}
                        className={`w-full ${isProcessing ? 'bg-primary/50' : 'bg-primary hover:bg-primary/90'} text-white py-6 text-base rounded-xl transition-all shadow-md shadow-primary/20 flex items-center justify-center`}
                      >
                        {isProcessing ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Procesando Orden...
                          </>
                        ) : (
                          `Pagar $${priceMXN} MXN`
                        )}
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Success View */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                      className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm"
                    >
                      <CheckCircle2 className="w-12 h-12" />
                    </motion.div>
                    <h2 className="font-serif text-3xl font-semibold text-primary mb-3">¡Orden Confirmada!</h2>
                    <p className="text-foreground-muted mb-8 max-w-sm">
                      Tu pago ha sido enlazado. En unas horas recibirás tu guía FedEx por correo electrónico de manera automática.
                    </p>
                    
                    <Button onClick={resetAndClose} variant="outline" className="px-8 py-6 rounded-xl border-primary/20 text-primary hover:bg-primary/5">
                      Volver a la página
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
