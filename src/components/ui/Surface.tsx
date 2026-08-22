import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/components/ui/utils';

type UICardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function UICard({ children, className, ...props }: UICardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-gray-100 shadow-md',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function UISection({ children, className, ...props }: UICardProps) {
  return (
    <div className={cn('bg-gray-50 p-4 rounded-xl space-y-4', className)} {...props}>
      {children}
    </div>
  );
}

export function UILoadingBlock({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'w-full bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-medium animate-pulse',
        className
      )}
    >
      {text}
    </div>
  );
}
