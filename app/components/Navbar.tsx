'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white shadow-md py-3' 
          : 'bg-white/95 backdrop-blur-md py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#2563eb" />
              <path 
                d="M8 24V12l8-6 8 6v12" 
                stroke="#fff" 
                strokeWidth="2" 
                strokeLinejoin="round" 
                fill="none" 
              />
              <rect x="13" y="18" width="6" height="6" fill="#f5a623" />
              <rect x="10" y="14" width="4" height="4" fill="rgba(255,255,255,0.5)" />
              <rect x="18" y="14" width="4" height="4" fill="rgba(255,255,255,0.5)" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-blue-600 tracking-tight">JIET</span>
            <span className="text-sm text-gray-600 -mt-1">Jind</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-medium transition-colors hover:text-blue-600 ${
                pathname === link.href 
                  ? 'text-blue-600' 
                  : 'text-gray-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link 
            href="/login" 
            className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
          >
            Student Login
          </Link>
          <Link 
            href="/admissions" 
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all duration-200"
          >
            Apply Now
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
          aria-label="Toggle menu"
        >
          <span 
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-1.5' : ''
            }`}
          />
          <span 
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span 
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-1.5' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-x-0 top-[73px] bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-6 py-8 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-lg font-medium py-2 ${
                pathname === link.href 
                  ? 'text-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex flex-col gap-4 pt-6 border-t">
            <Link 
              href="/login" 
              className="text-center py-3 text-gray-700 font-medium hover:text-blue-600 transition-colors"
            >
              Student Login
            </Link>
            <Link 
              href="/admissions" 
              className="text-center py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}