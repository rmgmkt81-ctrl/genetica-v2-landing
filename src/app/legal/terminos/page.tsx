import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TerminosYCondiciones() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-foreground-muted hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al Inicio
        </Link>
        
        <h1 className="font-serif text-4xl font-semibold text-primary mb-6">Términos y Condiciones</h1>
        <p className="text-foreground-muted mb-10">Última actualización: Noviembre 2026</p>

        <div className="prose prose-slate max-w-none text-foreground-muted space-y-6">
          <p>
            Al utilizar los servicios clínicos y de plataforma web de Genética Providencia, usted acepta someterse a los siguientes Términos y Condiciones de uso.
          </p>
          <h2 className="text-2xl font-serif text-primary mt-12 mb-4">Responsabilidad de Diagnóstico</h2>
          <p>
            Los reportes generados a partir de los estudios de genética médica ofrecen apoyo diagnóstico pero no reemplazan la evaluación y recomendación por parte de su médico especialista tratante.
          </p>
          <h2 className="text-2xl font-serif text-primary mt-12 mb-4">Políticas de Reembolso B2B y B2C</h2>
          <p>
            Debido a la naturaleza de los reactivos y cadena de procesamiento molecular, una vez iniciada la fase analítica de la muestra en laboratorio, el servicio no es reembolsable.
          </p>
        </div>
      </div>
    </main>
  );
}
