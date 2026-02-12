import { ReactNode } from 'react';

interface AlertProps {
  children: ReactNode;
  type?: 'error' | 'success' | 'info';
  className?: string;
}

export function Alert({ children, type = 'info', className = '' }: AlertProps) {
  const typeClasses = {
    error: 'bg-red-100 text-red-700',
    success: 'bg-green-100 text-green-800',
    info: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className={`${typeClasses[type]} p-3 rounded-lg mb-5 text-sm ${className}`}>
      {children}
    </div>
  );
}

