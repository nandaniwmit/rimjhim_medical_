import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Moon, Sun, ShoppingBag, Clock, HeartPulse } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Store' },
    { path: '/services', label: 'Services' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact Us' },
  ];

  // Close mobile menu on page change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="w-full z-50 transition-all duration-300 relative" id="app-header">
      {/* Top Banner (Emergency Contact & Business Hours) */}
      <div className="bg-medical-green dark:bg-medical-green-dark text-white py-2 px-4 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            <span>Gaya Store Hours: 9:00 AM - 10:00 PM (Daily Support)</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline">100% Genuine Medicines Guarantee</span>
            <a 
              href="tel:09661831963" 
              className="bg-white/10 hover:bg-white/25 px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 font-bold"
            >
              <Phone className="w-3 h-3" />
              Call Pharmacist: +91 96618 31963
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'sticky top-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-slate-100 dark:border-slate-800/80 py-3' 
            : 'bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/50 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Logo with clean SVG initials */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-medical-green rounded-xl flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-105">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </div>
            <div>
              <span className="font-bold text-lg md:text-xl text-slate-900 dark:text-slate-100 tracking-tight block m-0">
                Rimjhim <span className="text-medical-green">Medical</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 dark:text-slate-500 block -mt-0.5 font-bold">
                Gaya, Bihar • Trusted Healthcare
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-1.5 lg:gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-1.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-medical-green border-b-2 border-medical-green rounded-none'
                        : 'text-slate-500 dark:text-slate-400 hover:text-medical-green dark:hover:text-medical-green'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Actions Bar */}
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-100 dark:border-slate-700/50 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
              </button>

              {/* Order Online CTA */}
              <a
                href="#order-form-section"
                onClick={(e) => {
                  if (location.pathname !== '/') {
                    return;
                  }
                  e.preventDefault();
                  document.getElementById('order-form-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-medical-green" />
                Order Now
              </a>
            </div>
          </div>

          {/* Mobile Right Actions */}
          <div className="flex md:hidden items-center gap-2">
            {/* Theme Toggle Mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800 cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800 hover:text-medical-green dark:hover:text-medical-green cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-2xl py-4 px-4 flex flex-col gap-2 transition-all z-40 animate-in slide-in-from-top duration-200">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'text-medical-green bg-slate-50 dark:bg-slate-800/50'
                      : 'text-slate-700 dark:text-slate-300 hover:text-medical-green hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 mt-2 flex flex-col gap-2">
              <a
                href="#order-form-section"
                onClick={(e) => {
                  setIsMenuOpen(false);
                  if (location.pathname !== '/') {
                    return;
                  }
                  e.preventDefault();
                  document.getElementById('order-form-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-medical-green hover:bg-medical-green-dark text-white font-extrabold text-sm text-center py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-medical-green/10"
              >
                <ShoppingBag className="w-4 h-4" />
                WhatsApp Order Medicines
              </a>
              <a
                href="tel:09661831963"
                className="w-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-extrabold text-sm text-center py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call Pharmacist
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
