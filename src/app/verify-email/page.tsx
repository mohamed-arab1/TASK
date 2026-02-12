'use client';

import { VerifyEmailForm } from '@/components/auth';
import { Card, PageContainer } from '@/components/ui';

export default function VerifyEmailPage() {
  return (
    <PageContainer>
      <Card className="max-w-sm">
        <VerifyEmailForm />
      </Card>
    </PageContainer>
  );
}

