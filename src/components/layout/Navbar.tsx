// src/components/layout/Navbar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, HardHat, Map, Newspaper, AlertTriangle } from 'lucide-react';
import { cn } from '@/components/ui/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/Reportes', label: 'Reportar Daño', icon: AlertTriangle },
  { href: '/mapa-afectaciones', label: 'Mapa', icon: Map },
  { href: '/directorio-profesionales', label: 'Directorio', icon: HardHat },
  { href: '/muro-noticias', label: 'Noticias', icon: Newspaper },
] as const;

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="font-bold text-lg tracking-tight flex items-center gap-2 text-slate-800 shrink-0">
          <span className="w-8 h-8 rounded-xl bg-mint-100 flex items-center justify-center">
            <HardHat className="w-4.5 h-4.5 text-mint-600" size={18} />
          </span>
          Manos A La Obra
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium overflow-x-auto">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-full transition whitespace-nowrap',
                  isActive
                    ? 'bg-mint-100 text-mint-950 font-semibold'
                    : 'text-slate-600 hover:bg-mint-50 hover:text-mint-950'
                )}
              >
                <Icon size={16} className={isActive ? 'text-mint-600' : 'text-slate-400'} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}