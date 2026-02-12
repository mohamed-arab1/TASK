'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useVerifyEmail, useResendVerificationCode } from '@/lib/hooks/useAuth';
import { getToken, saveToken, saveUser } from '@/lib/auth';
import { verifyEmailSchema, type VerifyEmailFormData } from '@/lib/validations/auth';
import { Button, Alert } from '@/components/ui';

export function VerifyEmailForm() {
  const router = useRouter();
  const verifyMutation = useVerifyEmail();
  const resendMutation = useResendVerificationCode();
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<VerifyEmailFormData>({
    resolver: zodResolver(verifyEmailSchema),
  });

  const code = watch('code');

  // Handle input change to only allow digits and limit to 6
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setValue('code', value, { shouldValidate: true });
    setApiError('');
    setSuccess('');
  };

  const onSubmit = async (data: VerifyEmailFormData) => {
    setApiError('');
    setSuccess('');

    const token = getToken();
    if (!token) {
      setApiError('No authentication token found. Please register again.');
      return;
    }

    verifyMutation.mutate({ code: data.code, token }, {
      onSuccess: (response: { token?: string; user?: { name: string; email: string }; message?: string }) => {
        if (response.token) {
          saveToken(response.token);
          if (response.user) {
            saveUser(response.user);
          }
          router.push('/dashboard');
        } else {
          setApiError('Verification failed. Please try again.');
        }
      },
      onError: (err: Error) => {
        setApiError(err.message || 'Invalid verification code. Please try again.');
      },
    });
  };

  const handleResend = () => {
    setApiError('');
    setSuccess('');

    resendMutation.mutate(undefined, {
      onSuccess: () => {
        setSuccess('Verification code has been resent to your email.');
      },
      onError: (err: Error) => {
        setApiError(err.message || 'Failed to resend code. Please try again.');
      },
    });
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Verify Your Account</h1>
      <p className="text-base text-gray-500 mb-3 text-center">
        Enter the 6-digit verification code sent to your email
      </p>
      <p className="text-sm text-gray-600 mb-8 text-center bg-gray-100 p-3 rounded-lg">
        (For testing, use code: <strong className="text-indigo-500 font-bold">123456</strong>)
      </p>

      {apiError && <Alert type="error">{apiError}</Alert>}
      {success && <Alert type="success">{success}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="code" className="text-sm font-semibold text-gray-700">
            Verification Code
          </label>
          <input
            type="text"
            id="code"
            placeholder="123456"
            maxLength={6}
            className={`px-4 py-4 border-2 rounded-lg text-2xl font-semibold text-center tracking-widest transition-all focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white ${
              errors.code ? 'border-red-300' : 'border-gray-200'
            }`}
            {...register('code')}
            onChange={handleCodeChange}
          />
          {errors.code && <span className="text-sm text-red-600">{errors.code.message}</span>}
        </div>

        <Button
          type="submit"
          isLoading={verifyMutation.isPending}
          loadingText="Verifying..."
          disabled={code?.length !== 6}
          className="mt-2"
        >
          Verify Account
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-500 text-sm mb-3">Didn't receive the code?</p>
        <Button
          type="button"
          variant="secondary"
          onClick={handleResend}
          isLoading={resendMutation.isPending}
          loadingText="Sending..."
        >
          Resend Code
        </Button>
      </div>

      <p className="text-center mt-6 text-gray-500 text-sm">
        <a href="/login" className="text-indigo-500 font-semibold no-underline hover:underline">
          Back to Login
        </a>
      </p>
    </>
  );
}
