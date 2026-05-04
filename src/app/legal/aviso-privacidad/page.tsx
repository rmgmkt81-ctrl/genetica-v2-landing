import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AvisoPrivacidad() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-foreground-muted hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al Inicio
        </Link>
        
        <h1 className="font-serif text-4xl font-semibold text-primary mb-6">Aviso de Privacidad</h1>
        <p className="text-foreground-muted mb-10">Última actualización: Noviembre 2026</p>

        <div className="prose prose-slate max-w-none text-foreground-muted space-y-6">
          <p>
            En Genética Providencia, valoramos y respetamos la privacidad de tus datos de salud. Este Aviso de Privacidad regula el tratamiento de tus datos personales, en cumplimento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
          </p>
          <h2 className="text-2xl font-serif text-primary mt-12 mb-4">1. Responsable de la Protección de sus Datos</h2>
          <p>
            Genética Providencia S.A. de C.V., con domicilio en Providencia, Guadalajara, Jalisco, es responsable del tratamiento de sus datos personales.
          </p>
          <h2 className="text-2xl font-serif text-primary mt-12 mb-4">2. Fines de la Información</h2>
          <p>
            Sus datos de secuenciación genética y expediente clínico serán recabados para realizar exclusivamente los diagnósticos que usted, y/o su médico tratante previamente validado, soliciten explícitamente. Ninguna muestra será utilizada con fines de investigación de terceros sin su firma electrónica o física adicional.
          </p>
        </div>
      </div>
    </main>
  );
}
