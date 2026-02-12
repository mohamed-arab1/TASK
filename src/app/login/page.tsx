'use client';

import { LoginForm } from '@/components/auth';
import { Card, PageContainer } from '@/components/ui';

export default function LoginPage() {
  return (
    <PageContainer>
      <Card className="max-w-sm">
        <LoginForm />
      </Card>
    </PageContainer>
  );
}

