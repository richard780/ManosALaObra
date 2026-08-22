// src/components/layout/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 space-y-1">
        <p>© {new Date().getFullYear()} Manos A La Obra .co — Plataforma Comunitaria</p>
        <p className="text-mint-600">Análisis de afectaciones apoyado por Inteligencia Artificial</p>
      </div>
    </footer>
  );
}