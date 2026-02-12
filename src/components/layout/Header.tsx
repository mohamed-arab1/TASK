'use client';

import { useState } from 'react';
import {
  Home,
  Grid3x3,
  MousePointer2,
  MessageCircle,
  HelpCircle,
  ShoppingBag,
  Bell,
  Heart,
  ChevronDown,
  User,
  Menu,
  X,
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
      <span className="text-2xl font-bold text-[#8B4513] leading-none">
        Tinyt<span className="lowercase">á</span>les
      </span>
    </div>
  );
}

interface NavLinkProps {
  icon: React.ReactNode;
  label: string;
  href?: string;
}

function NavLink({ icon, label, href = '#' }: NavLinkProps) {
  return (
    <a
      href={href}
      className="flex items-center gap-2 text-gray-400 hover:text-gray-500 transition-colors"
    >
      <span className="flex-shrink-0 [&>svg]:stroke-gray-400">{icon}</span>
      <span className="text-sm font-normal">{label}</span>
    </a>
  );
}

interface UtilityItemProps {
  icon?: React.ReactNode;
  label?: string;
  showChevron?: boolean;
  href?: string;
  onClick?: () => void;
}

function UtilityItem({
  icon,
  label,
  showChevron = false,
  href,
  onClick,
}: UtilityItemProps) {
  const content = (
    <div className="flex items-center gap-1 text-black">
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {label && <span className="text-sm font-normal">{label}</span>}
      {showChevron && (
        <ChevronDown className="h-4 w-4 flex-shrink-0" strokeWidth={2} />
      )}
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        className="flex items-center hover:opacity-70 transition-opacity"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center hover:opacity-70 transition-opacity"
      aria-label={label || 'Utility item'}
    >
      {content}
    </button>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center">
              <Logo />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            <NavLink icon={<Home className="h-5 w-5" strokeWidth={1.5} />} label="Home" />
            <NavLink
              icon={<Grid3x3 className="h-5 w-5" strokeWidth={1.5} />}
              label="Our Category"
            />
            <NavLink
              icon={<MousePointer2 className="h-5 w-5" strokeWidth={1.5} />}
              label="About Us"
            />
            <NavLink
              icon={<MessageCircle className="h-5 w-5" strokeWidth={1.5} />}
              label="Contact Us"
            />
            <NavLink
              icon={<HelpCircle className="h-5 w-5" strokeWidth={1.5} />}
              label="FAQs"
            />
          </nav>

          {/* Desktop Utility Icons */}
          <div className="hidden lg:flex items-center gap-6 flex-shrink-0">
            <UtilityItem icon={<ShoppingBag className="h-5 w-5" strokeWidth={1.5} />} />
            <UtilityItem icon={<Bell className="h-5 w-5" strokeWidth={1.5} />} />
            <UtilityItem icon={<Heart className="h-5 w-5" strokeWidth={1.5} />} />
            <UtilityItem
              label="EN"
              showChevron={true}
            />
            <UtilityItem
              icon={<User className="h-5 w-5" strokeWidth={1.5} />}
              showChevron={true}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center p-2 text-black"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col gap-4">
              <NavLink icon={<Home className="h-5 w-5" strokeWidth={2} />} label="Home" />
              <NavLink
                icon={<Grid3x3 className="h-5 w-5" strokeWidth={2} />}
                label="Our Category"
              />
              <NavLink
                icon={<MousePointer2 className="h-5 w-5" strokeWidth={2} />}
                label="About Us"
              />
              <NavLink
                icon={<MessageCircle className="h-5 w-5" strokeWidth={2} />}
                label="Contact Us"
              />
              <NavLink
                icon={<HelpCircle className="h-5 w-5" strokeWidth={2} />}
                label="FAQs"
              />
            </nav>
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200">
              <UtilityItem icon={<ShoppingBag className="h-5 w-5" strokeWidth={2} />} />
              <UtilityItem icon={<Bell className="h-5 w-5" strokeWidth={2} />} />
              <UtilityItem icon={<Heart className="h-5 w-5" strokeWidth={2} />} />
              <UtilityItem label="EN" showChevron={true} />
              <UtilityItem
                icon={<User className="h-5 w-5" strokeWidth={2} />}
                showChevron={true}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

