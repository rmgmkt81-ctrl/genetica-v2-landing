"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Cómo Funciona", href: "#como-funciona", color: "var(--primary)" },
    { name: "Testi - Go", href: "#testi-go", color: "var(--secondary)" },
    { name: "Nosotros", href: "#equipo", color: "var(--primary)" },
    { name: "Contacto", href: "#contacto", color: "var(--primary)" },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-2 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center bg-white/40 backdrop-blur-xl border border-white/40 shadow-glass rounded-[2rem] px-4 sm:px-6 transition-all duration-300">
        <div className="w-full h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center" onClick={() => setIsOpen(false)}>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative h-[40px] w-[210px] sm:h-[58px] sm:w-[325px]"
            >
              <Image 
                src="/images/logos_svg/logo_genetica_providencia-08.svg"
                alt="Genética Providencia"
                fill
                className="object-contain object-left"
                priority
              />
            </motion.div>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-base font-medium text-foreground-muted tracking-wide">
            {navLinks.map((link, idx) => (
               <motion.a key={idx} whileHover={{ scale: 1.05, color: link.color }} href={link.href} className="transition-colors">
                 {link.name}
               </motion.a>
            ))}
          </nav>

          <div className="hidden md:block">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild className="hidden sm:inline-flex bg-accent hover:bg-accent/90 shadow-xl shadow-accent/20 border-none rounded-full px-6">
                <Link href="https://wa.me/+523322576045?text=Hola,%20quisiera%20consultar%20precios%20de%20sus%20servicios" target="_blank" rel="noopener noreferrer">
                  Consultar Precios
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary p-2 focus:outline-none bg-white/50 hover:bg-white/70 rounded-xl border border-white/40 shadow-sm transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full md:hidden overflow-hidden flex flex-col gap-2 pb-6 pt-2 border-t border-white/20"
            >
              <div className="flex flex-col gap-4 px-2">
                {navLinks.map((link, idx) => (
                  <a 
                    key={idx} 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-foreground-muted hover:text-primary transition-colors py-2 border-b border-black/5 last:border-0"
                  >
                    {link.name}
                  </a>
                ))}
                
                <Button asChild className="w-full bg-accent hover:bg-accent/90 shadow-xl shadow-accent/20 border-none rounded-2xl py-6 text-lg mt-4 h-14">
                  <Link href="https://wa.me/+523322576045?text=Hola,%20quisiera%20consultar%20precios%20de%20sus%20servicios" target="_blank" rel="noopener noreferrer">
                    Consultar Precios
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
