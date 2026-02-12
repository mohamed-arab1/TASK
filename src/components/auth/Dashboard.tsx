'use client';

import { useRouter } from 'next/navigation';
import { getUser, removeToken, removeUser } from '@/lib/auth';
import { Card, Button, PageContainer } from '@/components/ui';

interface DashboardProps {
  user: { name: string; email: string };
}

export function Dashboard({ user }: DashboardProps) {
  const router = useRouter();

  const handleLogout = () => {
    removeToken();
    removeUser();
    router.push('/login');
  };

  return (
    <PageContainer>
      <Card className="max-w-lg">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <h1 className="text-4xl font-bold text-gray-800 m-0">Welcome, {user.name}!</h1>
          <Button variant="danger" onClick={handleLogout} className="px-5 py-2.5 text-sm">
            Logout
          </Button>
        </div>
        
        <div className="mt-6">
          <div className="bg-gray-50 rounded-xl p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
              <span className="text-base font-semibold text-gray-600">Name:</span>
              <span className="text-base text-gray-800 font-medium">{user.name}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
              <span className="text-base font-semibold text-gray-600">Email:</span>
              <span className="text-base text-gray-800 font-medium">{user.email}</span>
            </div>
          </div>
        </div>
      </Card>
    </PageContainer>
  );
}

