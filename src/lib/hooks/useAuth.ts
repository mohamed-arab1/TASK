import { useMutation } from '@tanstack/react-query';
import { register, login, verifyEmail, resendVerificationCode } from '../api';
import type { RegisterData, LoginData, AuthResponse } from '../api';

export function useRegister() {
  return useMutation<AuthResponse, Error, RegisterData>({
    mutationFn: register,
  });
}

export function useLogin() {
  return useMutation<AuthResponse, Error, LoginData>({
    mutationFn: login,
  });
}

export function useVerifyEmail() {
  return useMutation<AuthResponse, Error, { code: string; token: string }>({
    mutationFn: ({ code, token }: { code: string; token: string }) => verifyEmail(code, token),
  });
}

export function useResendVerificationCode() {
  return useMutation<{ message: string }, Error, void>({
    mutationFn: resendVerificationCode,
  });
}

