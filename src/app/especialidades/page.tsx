import Link from "next/link";
import { ArrowLeft, Dna } from "lucide-react";

export default function Especialidades() {
  return (
    <main className="min-h-screen bg-background-soft flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white rounded-[2.5rem] p-10 md:p-16 shadow-xl relative overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-3xl z-0" />
        
        <Link href="/" className="relative z-10 inline-flex items-center text-sm font-medium text-foreground-muted hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al Inicio
        </Link>
        
        <h1 className="relative z-10 font-serif text-4xl font-semibold text-primary mb-6">
          Nuestras Especialidades Científicas
        </h1>
        <p className="relative z-10 text-foreground-muted mb-12 text-lg max-w-2xl">
          Conoce nuestro catálogo completo de paneles genéticos diseñados bajo estándares bioinformáticos internacionales de precisión y rigurosidad.
        </p>

        <div className="relative z-10 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-background-soft border">
            <Dna className="w-8 h-8 text-secondary mb-4" />
            <h3 className="font-semibold text-xl mb-2">Exoma Clínico</h3>
            <p className="text-foreground-muted text-sm">Secuenciación de regiones codificantes para identificación de variantes de un solo nucleótido (SNVs).</p>
          </div>
          <div className="p-6 rounded-3xl bg-background-soft border">
            <Dna className="w-8 h-8 text-secondary mb-4" />
            <h3 className="font-semibold text-xl mb-2">Terapia y Farmacogenética</h3>
            <p className="text-foreground-muted text-sm">Paneles de asimilación de fármacos para tratamiento oncológico y psiquiátrico de alta eficacia.</p>
          </div>
          <div className="p-6 rounded-3xl bg-background-soft border md:col-span-2 text-center mt-4">
             <p className="text-foreground-muted italic">Directorio en construcción...</p>
          </div>
        </div>
      </div>
    </main>
  );
}
