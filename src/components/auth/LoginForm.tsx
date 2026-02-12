'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLogin } from '@/lib/hooks/useAuth';
import { saveToken, saveUser } from '@/lib/auth';
import { loginSchema, type LoginFormData } from '@/lib/validations/auth';
import { Input, Button, Alert } from '@/components/ui';

export function LoginForm() {
  const router = useRouter();
  const loginMutation = useLogin();
  const [apiError, setApiError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setApiError('');
    loginMutation.mutate(data, {
      onSuccess: (response: { token?: string; user?: { name: string; email: string }; message?: string }) => {
        if (response.token) {
          saveToken(response.token);
          if (response.user) {
            saveUser(response.user);
          }
          router.push('/dashboard');
        } else {
          setApiError('Login failed. Please try again.');
        }
      },
      onError: (err: Error) => {
        setApiError(err.message || 'Login failed. Please check your credentials.');
      },
    });
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Welcome Back</h1>
      <p className="text-base text-gray-500 mb-8 text-center">Sign in to your account</p>

      {apiError && <Alert type="error">{apiError}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          {...register('email')}
          error={errors.email?.message}
        />

        <Input
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          {...register('password')}
          error={errors.password?.message}
        />

        <Button
          type="submit"
          isLoading={loginMutation.isPending}
          loadingText="Signing in..."
          className="mt-2"
        >
          Login
        </Button>
      </form>

      <p className="text-center mt-6 text-gray-500 text-sm">
        Don't have an account?{' '}
        <a href="/register" className="text-indigo-500 font-semibold no-underline hover:underline">
          Register
        </a>
      </p>
    </>
  );
}
