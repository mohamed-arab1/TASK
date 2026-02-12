'use client';

import { useState } from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MessageCircle,
  Send,
} from 'lucide-react';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Cloud - light blue outline */}
        <path
          d="M12 20C12 16.6863 14.6863 14 18 14C19.5 14 20.9 14.6 22 15.5C23.1 14.6 24.5 14 26 14C29.3137 14 32 16.6863 32 20C32 23.3137 29.3137 26 26 26H18C14.6863 26 12 23.3137 12 20Z"
          stroke="#BFDBFE"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Butterfly - light brown */}
        <circle cx="18" cy="16" r="2" stroke="#D4A574" strokeWidth="1.5" fill="none" />
        <circle cx="22" cy="16" r="2" stroke="#D4A574" strokeWidth="1.5" fill="none" />
        <path
          d="M18 18L20 20L22 18"
          stroke="#D4A574"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Ladder - light brown outline */}
        <path
          d="M20 20L20 8"
          stroke="#D4A574"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M18 14L22 14"
          stroke="#D4A574"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M18 10L22 10"
          stroke="#D4A574"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Star - light brown outline */}
        <path
          d="M20 8L21.5 5L20 6.5L18.5 5L20 8Z"
          stroke="#D4A574"
          strokeWidth="1.5"
          fill="none"
          strokeLinejoin="round"
        />
        {/* Star rays - radiating lines */}
        <path
          d="M20 6.5L20 3"
          stroke="#D4A574"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M20 6.5L23 5.5"
          stroke="#D4A574"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M20 6.5L17 5.5"
          stroke="#D4A574"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M20 6.5L22.5 8"
          stroke="#D4A574"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M20 6.5L17.5 8"
          stroke="#D4A574"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-2xl font-bold text-white leading-none">
        Tinyt<span className="lowercase">á</span>les
      </span>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <footer className="relative w-full bg-[#4B423A] text-white overflow-hidden">
      {/* Blurred background image */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://via.placeholder.com/1200x600/F5F5F5/CCCCCC?text=Child+Image")',
          filter: 'blur(8px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Information */}
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh
              euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad
              minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut
              aliquip ex ea commodo consequat.
            </p>
          </div>

          {/* Let Us Help Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg md:text-xl font-bold text-white">Let Us Help</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="/account"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  My Account
                </a>
              </li>
              <li>
                <a
                  href="/faqs"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="/categories"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  All Products
                </a>
              </li>
            </ul>
          </div>

          {/* Policies Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg md:text-xl font-bold text-white">Policies</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="/refund-policy"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  Refund Policy
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/cancellation-policy"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  Cancellation Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="text-sm md:text-base text-gray-300 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Send Email & Follow Us Section */}
          <div className="flex flex-col gap-6">
            {/* Send Email */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg md:text-xl font-bold text-white">Send Email</h3>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-400 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#D4A574]"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#D4A574] hover:bg-[#C89664] text-white font-semibold px-6 py-3 rounded-lg transition-colors flex-shrink-0"
                >
                  Send
                </button>
              </form>
            </div>

            {/* Follow Us */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg md:text-xl font-bold text-white">Follow Us</h3>
              <div className="flex items-center gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#D4A574] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-6 w-6" strokeWidth={2} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#D4A574] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-6 w-6" strokeWidth={2} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#D4A574] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-6 w-6" strokeWidth={2} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#D4A574] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-6 w-6" strokeWidth={2} />
                </a>
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#D4A574] transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-6 w-6" strokeWidth={2} />
                </a>
                <a
                  href="https://telegram.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#D4A574] transition-colors"
                  aria-label="Telegram"
                >
                  <Send className="h-6 w-6" strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

