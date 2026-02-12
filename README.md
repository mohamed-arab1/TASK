# Task Auth - Next.js Authentication App

A modern authentication flow built with Next.js 14, featuring registration, login, email verification, and a protected dashboard.

## Features

- **Register Page**: Full name, email, password, phone number, and country code
- **Login Page**: Email and password authentication
- **Verify Account Page**: 6-digit verification code input (test code: 123456)
- **Dashboard**: Protected page showing welcome message with user name
- **Token Management**: Secure token storage in localStorage
- **Modern UI**: Beautiful gradient design with responsive layout

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and set your API base URL:
```
NEXT_PUBLIC_API_BASE_URL=https://tinytales.trendline.marketing/api
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

The application uses the following environment variable:
- `NEXT_PUBLIC_API_BASE_URL` - The base URL for the API (default: `https://tinytales.trendline.marketing/api`)

Create a `.env.local` file in the root directory with your configuration.

## API Endpoints

The application connects to:
- **Base URL**: Configured via `NEXT_PUBLIC_API_BASE_URL` environment variable
- **Register**: `POST /auth/register`
- **Login**: `POST /auth/login`
- **Verify Email**: `POST /auth/verify-email`
- **Resend Code**: `POST /auth/verify-email/resend-code`

## Authentication Flow

1. **Register**: User creates an account with all required fields
2. **Verify Email**: User enters verification code (123456 for testing)
3. **Login**: User logs in with email and password
4. **Dashboard**: After successful login, user is redirected to dashboard with welcome message

## Project Structure

```
task-auth/
├── src/
│   ├── app/
│   │   ├── dashboard/       # Protected dashboard page
│   │   ├── login/          # Login page
│   │   ├── register/       # Registration page
│   │   ├── verify-email/   # Email verification page
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page (redirects)
│   │   └── globals.css     # Global styles
│   └── lib/
│       ├── api.ts          # API utility functions
│       └── auth.ts         # Authentication helpers
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Technologies Used

- Next.js 14 (App Router)
- TypeScript
- React 18
- Tailwind CSS

## Notes

- The verification code for testing is **123456**
- Tokens are stored in localStorage
- User data is stored in localStorage after successful login
- All forms include proper validation and error handling

