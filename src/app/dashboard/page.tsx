'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, getUser } from '@/lib/auth';
import { Dashboard } from '@/components/auth';
import { Card, PageContainer } from '@/components/ui';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    const userData = getUser();

    if (!token) {
      router.push('/login');
      return;
    }

    if (userData) {
      setUser(userData);
    } else {
      router.push('/login');
    }

    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <PageContainer>
        <Card className="max-w-lg">
          <div>Loading...</div>
        </Card>
      </PageContainer>
    );
  }

  if (!user) {
    return null;
  }

  return <Dashboard user={user} />;
}

