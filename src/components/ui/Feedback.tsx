import type { ReactNode } from 'react';
import { cn } from '@/components/ui/utils';

type AlertVariant = 'error' | 'success' | 'info';

interface UIInlineAlertProps {
  children: ReactNode;
  className?: string;
  variant?: AlertVariant;
  icon?: ReactNode;
}

const variantStyles: Record<AlertVariant, string> = {
  // Error: rosa pastel suave de alto contraste y aspecto limpio
  error: 'bg-rose-50/90 text-rose-900 border-rose-100/80',

  // Éxito / Confirmación: verde menta que conecta con el tema principal de la app
  success: 'bg-mint-50/90 text-mint-950 border-mint-100/80',

  // Información: azul pastel neutro
  info: 'bg-sky-50/90 text-sky-950 border-sky-100/80',
};

export function UIInlineAlert({
  children,
  className,
  variant = 'error',
  icon,
}: UIInlineAlertProps) {
  return (
    <div
      className={cn(
        // Curvatura suave + sombra sutil estilo tarjeta flotante
        'mb-6 p-4 text-sm rounded-2xl border backdrop-blur-sm flex items-start gap-3 shadow-sm transition-all duration-200',
        variantStyles[variant],
        className
      )}
    >
      {icon && <span className="shrink-0 mt-0.5">{icon}</span>}
      <div className="flex-1 font-medium leading-relaxed">{children}</div>
    </div>
  );
}