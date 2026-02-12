'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRegister } from '@/lib/hooks/useAuth';
import { saveToken } from '@/lib/auth';
import { registerSchema, type RegisterFormData } from '@/lib/validations/auth';
import { Select, Button, Alert } from '@/components/ui';
import { Input } from '@/components/ui';
import { Eye, EyeOff } from 'lucide-react';

export function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegister();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      mobile_country_code: '971',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setApiError('');
    registerMutation.mutate(data, {
      onSuccess: (response: { token?: string; user?: { name: string; email: string }; message?: string }) => {
        if (response.token) {
          saveToken(response.token);
        }
        router.push('/verify-email');
      },
      onError: (err: Error) => {
        setApiError(err.message || 'Registration failed. Please try again.');
      },
    });
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Create Account</h1>
      <p className="text-base text-gray-500 mb-8 text-center">Sign up to get started</p>

      {apiError && <Alert type="error">{apiError}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <Input
          id="name"
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          {...register('name')}
          error={errors.name?.message}
        />

        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          {...register('email')}
          error={errors.email?.message}
        />

        <Select
          id="mobile_country_code"
          label="Country Code"
          {...register('mobile_country_code')}
          error={errors.mobile_country_code?.message}
        >
          <option value="971">+971 (UAE)</option>
          <option value="1">+1 (USA/Canada)</option>
          <option value="44">+44 (UK)</option>
          <option value="91">+91 (India)</option>
          <option value="966">+966 (Saudi Arabia)</option>
        </Select>

        <Input
          id="mobile"
          label="Phone Number"
          type="tel"
          placeholder="Enter your phone number"
          {...register('mobile')}
          error={errors.mobile?.message}
        />

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm font-semibold text-gray-700">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              className={`w-full px-4 py-3 border-2 rounded-lg text-base pr-11 transition-all focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white ${
                errors.password ? 'border-red-300' : 'border-gray-200'
              }`}
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {errors.password && <span className="text-sm text-red-600">{errors.password.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password_confirmation" className="text-sm font-semibold text-gray-700">
            Confirm Password
          </label>
          <div className="relative">
            <input
              id="password_confirmation"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm your password"
              className={`w-full px-4 py-3 border-2 rounded-lg text-base pr-11 transition-all focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white ${
                errors.password_confirmation ? 'border-red-300' : 'border-gray-200'
              }`}
              {...register('password_confirmation')}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(prev => !prev)}
              className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {errors.password_confirmation && (
            <span className="text-sm text-red-600">{errors.password_confirmation.message}</span>
          )}
        </div>

        <Button
          type="submit"
          isLoading={registerMutation.isPending}
          loadingText="Creating Account..."
          className="mt-2"
        >
          Register
        </Button>
      </form>

      <p className="text-center mt-6 text-gray-500 text-sm">
        Already have an account?{' '}
        <a href="/login" className="text-indigo-500 font-semibold no-underline hover:underline">
          Login
        </a>
      </p>
    </>
  );
}
