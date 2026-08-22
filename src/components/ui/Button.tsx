import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/components/ui/utils';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

type UIButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
};

// Paleta verde menta (mint, definida en tailwind.config.ts), blanco y tonos neutros
const variantClassMap: Record<ButtonVariant, string> = {
  // Principal: verde menta vibrante con texto oscuro de alto contraste
  primary:
    'bg-mint-500 text-mint-950 hover:bg-mint-400 shadow-sm shadow-mint-500/20 disabled:bg-slate-200 disabled:text-slate-400',

  // Secundario: blanco limpio con borde suave en verde menta
  outline:
    'bg-white text-slate-700 border border-mint-100 hover:border-mint-200 hover:bg-mint-50 hover:text-mint-950 shadow-sm',

  // Flotante: transparente con sutil toque menta al pasar el mouse
  ghost:
    'bg-transparent text-slate-600 hover:bg-mint-50 hover:text-mint-950',

  // Confirmación: menta profundo con texto blanco
  success:
    'bg-mint-600 text-white hover:bg-mint-600/90 shadow-sm shadow-mint-600/20 disabled:bg-slate-200',
};

// Bordes redondeados consistentes en toda la app
const sizeClassMap: Record<ButtonSize, string> = {
  sm: 'py-2 px-3.5 text-xs rounded-full',
  md: 'py-2.5 px-5 text-sm rounded-2xl',
  lg: 'py-3.5 px-6 text-sm font-bold rounded-2xl',
};

export default function UIButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  className,
  children,
  ...props
}: UIButtonProps) {
  return (
    <button
      className={cn(
        // Microinteracción táctil: pequeña pulsación visual al hacer clic
        'font-semibold transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none',
        variantClassMap[variant],
        sizeClassMap[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children}
    </button>
  );
}