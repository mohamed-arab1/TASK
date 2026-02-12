const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://tinytales.trendline.marketing/api';

export interface RegisterData {
  name: string;
  email: string;
  mobile: string;
  password: string;
  password_confirmation: string;
  mobile_country_code: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface VerifyEmailData {
  code: string;
}

export interface UserData {
  id: number;
  type: string;
  name: string;
  email: string;
  mobile_country_code: string;
  mobile: string;
  image: string;
  email_verified_at: boolean | string;
  count_items_cart: number;
  token?: string;
}

export interface ApiResponse<T = UserData> {
  status: boolean;
  status_code: number;
  data: T;
  message: string;
}

export interface AuthResponse {
  token?: string;
  user?: {
    name: string;
    email: string;
  };
  message?: string;
}

// Convert object to FormData
function objectToFormData(obj: RegisterData | LoginData): FormData {
  const formData = new FormData();
  Object.entries(obj).forEach(([key, value]) => {
    formData.append(key, String(value));
  });
  return formData;
}

export async function register(data: RegisterData): Promise<AuthResponse> {
  const formData = objectToFormData(data);
  
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    body: formData,
  });

  const result: ApiResponse<UserData> = await response.json();

  if (!response.ok || !result.status) {
    throw new Error(result.message || 'Registration failed');
  }

  // Extract token and user from the response
  return {
    token: result.data.token,
    user: {
      name: result.data.name,
      email: result.data.email,
    },
    message: result.message,
  };
}

export async function login(data: LoginData): Promise<AuthResponse> {
  const formData = objectToFormData(data);
  
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    body: formData,
  });

  const result: ApiResponse<UserData> = await response.json();

  if (!response.ok || !result.status) {
    throw new Error(result.message || 'Login failed');
  }

  // Extract token and user from the response
  return {
    token: result.data.token,
    user: {
      name: result.data.name,
      email: result.data.email,
    },
    message: result.message,
  };
}

export async function verifyEmail(code: string, token: string): Promise<AuthResponse> {
  const response = await fetch(`${BASE_URL}/auth/verify-email`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ code }),
  });

  const result: ApiResponse<UserData> = await response.json();

  if (!response.ok || !result.status) {
    throw new Error(result.message || 'Verification failed');
  }

  // Extract token and user from the response
  return {
    token: result.data.token,
    user: {
      name: result.data.name,
      email: result.data.email,
    },
    message: result.message,
  };
}

export async function resendVerificationCode(): Promise<{ message: string }> {
  const response = await fetch(`${BASE_URL}/auth/verify-email/resend-code`, {
    method: 'POST',
  });

  const result: ApiResponse = await response.json();

  if (!response.ok || !result.status) {
    throw new Error(result.message || 'Failed to resend code');
  }

  return { message: result.message };
}

