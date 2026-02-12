import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  const baseClasses = 'bg-white rounded-2xl p-10 w-full shadow-2xl';
  const defaultMaxWidth = className.includes('max-w-') ? '' : 'max-w-md';
  
  return (
    <div className={`${baseClasses} ${defaultMaxWidth} ${className}`}>
      {children}
    </div>
  );
}

