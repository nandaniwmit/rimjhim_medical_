import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingFeatures from './components/FloatingFeatures';
import { HeartPulse } from 'lucide-react';

// Lazy loading pages for premium loading performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));

// Automatically scrolls to top of page on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Fallback spinner component during lazy load resolving
function PageLoader() {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300">
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-4 border-slate-200 border-t-emerald-600 animate-spin"></div>
        <HeartPulse className="w-6 h-6 text-emerald-600 absolute animate-pulse" />
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">
        Loading Rimjhim Medical...
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 selection:bg-emerald-500/35 selection:text-emerald-900">
        <ScrollToTop />
        
        {/* Sticky Header Navigation */}
        <Header />
        
        {/* Main Routed Content Area */}
        <main className="flex-grow pb-16 sm:pb-0">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        
        {/* Persistent Footer with tracking integration */}
        <Footer />
        
        {/* Reusable Floating Widgets (Call, WhatsApp, Scroll to Top, Sticky CTA) */}
        <FloatingFeatures />
      </div>
    </Router>
  );
}
