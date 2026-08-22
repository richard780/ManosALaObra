import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/components/ui/utils';

type LabelProps = {
  children: ReactNode;
  required?: boolean;
  className?: string;
};

// 1. Etiqueta con estilo moderno y asterisco menta
export function UILabel({ children, required = false, className }: LabelProps) {
  return (
    <label className={cn('block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1 select-none', className)}>
      {children} {required && <span className="text-mint-600 font-extrabold">*</span>}
    </label>
  );
}

type UIInputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
};

// 2. Input estilizado con fondo suave y bordes redondeados
export function UIInput({ icon, className, ...props }: UIInputProps) {
  const baseStyles =
    'w-full py-3 bg-mint-50/60 hover:bg-mint-50 border border-mint-100 rounded-2xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-mint-400 focus:border-mint-400 focus:outline-none transition-all duration-200';

  if (icon) {
    return (
      <div className="relative flex items-center">
        <span className="absolute left-4 text-mint-600/80 pointer-events-none shrink-0 flex items-center justify-center">
          {icon}
        </span>
        <input
          className={cn(baseStyles, 'pl-11 pr-4', className)}
          {...props}
        />
      </div>
    );
  }

  return (
    <input
      className={cn(baseStyles, 'px-4', className)}
      {...props}
    />
  );
}

// 3. Textarea adaptado para descripciones largas
export function UITextarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full px-4 py-3 bg-mint-50/60 hover:bg-mint-50 border border-mint-100 rounded-2xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-mint-400 focus:border-mint-400 focus:outline-none transition-all duration-200 min-h-[100px] resize-y',
        className
      )}
      {...props}
    />
  );
}

// 4. Menú desplegable Select estilizado
export function UISelect({
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'w-full px-4 py-3 bg-mint-50/60 hover:bg-mint-50 border border-mint-100 rounded-2xl text-sm text-slate-800 focus:bg-white focus:ring-2 focus:ring-mint-400 focus:border-mint-400 focus:outline-none transition-all duration-200 cursor-pointer',
        className
      )}
      {...props}
    />
  );
}