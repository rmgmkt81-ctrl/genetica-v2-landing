"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useFlavor } from "@/context/LandingFlavorContext";

export default function FooterForm() {
  const { flavor } = useFlavor();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", interestedIn: "Diagnóstico Preventivo" });
  const [errors, setErrors] = useState<{ email?: string; name?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Default WhatsApp generic number since no destination was provided yet
  const WA_NUMBER = "+523322576045";
  const waLinkConsult = `https://wa.me/${WA_NUMBER}?text=Hola,%20quisiera%20consultar%20precios%20de%20sus%20servicios%20como%20${flavor === 'patient' ? 'paciente' : 'clínica/especialista'}`;

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleBlur = (field: "name" | "email") => {
    const newErrors = { ...errors };
    if (field === "email") {
      if (!formData.email) newErrors.email = "El correo es obligatorio.";
      else if (!validateEmail(formData.email)) newErrors.email = "Escribe un correo válido.";
      else delete newErrors.email;
    }
    if (field === "name") {
      if (!formData.name) newErrors.name = "El nombre es obligatorio.";
      else delete newErrors.name;
    }
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !validateEmail(formData.email)) {
      handleBlur("name");
      handleBlur("email");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "d4607a52-abd0-4eed-9fb9-ccfef8fe69f7",
          name: formData.name,
          email: formData.email,
          subject: "Nuevo Prospecto - Landing Genética",
          from_name: "Sistema Landing Web",
          message: `NUEVA SOLICITUD DE INFORMACIÓN

► Nombre del Paciente/Clínica: ${formData.name}
► Correo de Contacto: ${formData.email}
► Teléfono proporcionado: ${formData.phone || "Ninguno"}
► Tipo de Especialidad: ${formData.interestedIn}

(El visitante está esperando ser contactado pronto).`
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
      } else {
        console.error("Error al enviar formulario:", result);
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer id="contacto" className="bg-primary pt-20 md:pt-24 pb-12 relative overflow-hidden transition-colors duration-500">
      {/* Background Graphic */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary opacity-20 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 relative z-10 mb-16">
        
        {/* Text Side */}
        <div className="flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={flavor}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white mb-8 leading-tight md:leading-snug">
                Elige la claridad en <br className="hidden md:block"/><span className="text-accent">{flavor === "patient" ? 'tus resultados.' : 'tus diagnósticos.'}</span>
              </h2>
              <p className="text-lg mb-8 max-w-md text-blue-100">
                {flavor === "patient" 
                  ? "Rellena el formulario o háblanos por WhatsApp para consultar nuestros precios de asesoría preventiva y resolver tus dudas sin compromiso."
                  : "Solicita hablar con nuestro director médico de laboratorio, conéctate vía WhatsApp o solicita nuestra lista de precios institucionales B2B."}
              </p>
            </motion.div>
          </AnimatePresence>
          
          <div className="space-y-4 text-sm text-blue-200 mt-4 mb-8">
            <p>📍 Av Montevideo 2832, Providencia 3a. Secc, 44630 Guadalajara, Jal.</p>
            <p>📞 +52 (33) 2257 6045</p>
            <p>✉️ contacto@geneticaprovidencia.com</p>
          </div>

          <div className="w-full h-48 md:h-64 rounded-2xl overflow-hidden shadow-lg border border-white/10 relative z-10 mt-6">
            <iframe 
              src="https://www.google.com/maps?q=Av+Montevideo+2832,+Providencia+3a.+Secc,+44630+Guadalajara,+Jal.&output=embed"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </div>
        </div>

        {/* Form Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative"
        >
          {success ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-semibold text-primary mb-2">¡Gracias por tu interés!</h3>
              <p className="text-foreground-muted">Un asesor se pondrá en contacto contigo muy pronto a través de {formData.email}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h3 className="text-2xl font-semibold text-primary mb-2">Solicita Información</h3>
              
              <div>
                <label className="block text-sm font-medium text-foreground-muted mb-1.5" htmlFor="name">Nombre / Organización *</label>
                <input 
                  type="text" 
                  id="name"
                  className={`w-full bg-background-soft border ${errors.name ? 'border-red-500' : 'border-background-soft focus:border-secondary'} rounded-2xl px-4 py-3 outline-none transition-colors`}
                  placeholder="Ej. Juan Pérez / Hospital Lomas"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  onBlur={() => handleBlur("name")}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground-muted mb-1.5" htmlFor="email">Correo electrónico *</label>
                <input 
                  type="email" 
                  id="email"
                  className={`w-full bg-background-soft border ${errors.email ? 'border-red-500' : 'border-background-soft focus:border-secondary'} rounded-2xl px-4 py-3 outline-none transition-colors`}
                  placeholder="tu@correo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  onBlur={() => handleBlur("email")}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground-muted mb-1.5" htmlFor="phone">Teléfono (Opcional)</label>
                <input 
                  type="tel" 
                  id="phone"
                  className="w-full bg-background-soft border border-background-soft focus:border-secondary rounded-2xl px-4 py-3 outline-none transition-colors"
                  placeholder="(33) 2257 6045"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex-1 bg-primary text-white hover:bg-primary/90 h-12 rounded-2xl font-medium transition-colors shadow-sm"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Correo"}
                </button>
                <Link 
                  href={waLinkConsult}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-accent text-white hover:bg-accent/90 h-12 rounded-2xl font-medium transition-colors shadow-xl shadow-accent/20 flex items-center justify-center text-center"
                >
                  Consultar WhatsApp
                </Link>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      {/* Footer Legals */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-blue-200/60">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="relative h-8 w-36 mb-4 md:mb-0 md:mr-4">
            <Image 
              src="/images/logos_svg/logo_genetica_providencia-02.svg"
              alt="Genética Providencia Logo"
              fill
              className="object-contain object-left opacity-90"
            />
          </div>
          <Link href="/legal/aviso-privacidad" className="hover:text-white transition-colors">Aviso de Privacidad</Link>
          <Link href="/legal/terminos" className="hover:text-white transition-colors">Términos y Condiciones</Link>
        </div>
        <div>
          &copy; {new Date().getFullYear()} Genética Providencia. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
