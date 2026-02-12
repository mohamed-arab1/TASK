'use client';

import { RegisterForm } from '@/components/auth';
import { Card, PageContainer } from '@/components/ui';

export default function RegisterPage() {
  return (
    <PageContainer>
      <Card>
        <RegisterForm />
      </Card>
    </PageContainer>
  );
}

