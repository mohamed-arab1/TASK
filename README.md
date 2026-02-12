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

## Page Navigation & Routing

### Available Pages

#### 1. **Home Page** (`/`)
- **URL**: `http://localhost:3000/`
- **Access**: Direct navigation or default route
- **Behavior**: 
  - If user has a valid token → redirects to `/dashboard`
  - If no token → redirects to `/register`
- **Purpose**: Entry point that routes users based on authentication status

#### 2. **Register Page** (`/register`)
- **URL**: `http://localhost:3000/register`
- **Access**: 
  - Direct URL navigation
  - Redirected from home page if not authenticated
  - Link from login page ("Already have an account? Login")
- **Features**: Registration form with validation
- **After Submit**: Redirects to `/verify-email` upon successful registration

#### 3. **Login Page** (`/login`)
- **URL**: `http://localhost:3000/login`
- **Access**: 
  - Direct URL navigation
  - Link from register page ("Already have an account? Login")
  - Redirected from dashboard if token is invalid
- **Features**: Email and password authentication
- **After Submit**: Redirects to `/dashboard` upon successful login

#### 4. **Verify Email Page** (`/verify-email`)
- **URL**: `http://localhost:3000/verify-email`
- **Access**: 
  - Redirected from `/register` after successful registration
  - Direct URL navigation (if user has pending verification)
- **Features**: 6-digit verification code input
- **Test Code**: `123456`
- **After Submit**: User can proceed to login

#### 5. **Dashboard** (`/dashboard`)
- **URL**: `http://localhost:3000/dashboard`
- **Access**: 
  - Redirected from `/login` after successful authentication
  - Redirected from home page (`/`) if user has valid token
  - Direct URL navigation (protected - requires authentication)
- **Protection**: 
  - Checks for valid token in localStorage
  - Redirects to `/login` if no token or invalid token
- **Features**: Displays welcome message with user's name

#### 6. **Product Details Page** (`/product-details`)
- **URL**: `http://localhost:3000/product-details`
- **Access**: 
  - Direct URL navigation
  - Header navigation links (when implemented)
  - Product card clicks (when implemented)
- **Features**: 
  - Full product information display
  - Product image gallery with thumbnails
  - Product details, pricing, and options
  - Rating and reviews section
  - Similar items carousel
  - Breadcrumb navigation
- **Layout**: Includes Header and Footer components

### Navigation Components

#### Header Navigation
The header (present on product pages) includes:
- **Logo**: Links to home page (`/`)
- **Navigation Links**: Home, Our Category, About Us, Contact Us, FAQs
- **Utility Icons**: Shopping bag, notifications, wishlist, language selector, user profile
- **Mobile Menu**: Responsive hamburger menu for mobile devices

#### Footer Navigation
The footer (present on product pages) includes:
- **Company Information**: Logo and description
- **Let Us Help**: Links to My Account, FAQs, Categories, All Products
- **Policies**: Links to Refund Policy, About Us, Cancellation Policy, Terms and Conditions, Privacy Policy
- **Email Subscription**: Email input with send button
- **Social Media**: Links to Facebook, Twitter, Instagram, LinkedIn, WhatsApp, Telegram

### Route Protection

- **Protected Routes**: `/dashboard` requires valid authentication token
- **Public Routes**: `/register`, `/login`, `/verify-email`, `/product-details`
- **Auto-redirects**: Home page (`/`) automatically routes based on auth status

## Project Structure

```
task-auth/
├── src/
│   ├── app/
│   │   ├── dashboard/          # Protected dashboard page
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── verify-email/      # Email verification page
│   │   ├── product-details/   # Product details page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page (redirects)
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── auth/              # Authentication components
│   │   ├── layout/            # Header and Footer components
│   │   ├── product/           # Product-related components
│   │   └── ui/                # Reusable UI components
│   └── lib/
│       ├── api.ts             # API utility functions
│       ├── auth.ts            # Authentication helpers
│       └── hooks/             # Custom React hooks
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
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

