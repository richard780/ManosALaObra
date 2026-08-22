// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

// Metadatos globales de la aplicación
export const metadata: Metadata = {
  title: 'Manos A La Obra | Plataforma Comunitaria',
  description: 'Reporte y evaluación de daños estructurales con Inteligencia Artificial.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-slate-50 text-slate-800 flex flex-col min-h-screen antialiased`}>
        {/* Navbar superior fija */}
        <Navbar />

        {/* Área central variable donde se renderiza cada page.tsx */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 md:px-8">
          {children}
        </main>

        {/* Footer inferior fijo */}
        <Footer />
      </body>
    </html>
  );
}