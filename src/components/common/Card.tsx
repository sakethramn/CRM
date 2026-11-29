import { type ReactNode } from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export function Card({ children, className, onClick, hover = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'card animate-fade-in',
        hover && 'cursor-pointer hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-300',
        className
      )}
    >
      {children}
    </div>
  );
}
