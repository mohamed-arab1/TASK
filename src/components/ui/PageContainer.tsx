import { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="w-full flex justify-center items-center min-h-screen p-5">
      {children}
    </div>
  );
}

