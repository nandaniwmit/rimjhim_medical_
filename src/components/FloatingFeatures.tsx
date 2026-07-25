import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp, ShoppingBag } from 'lucide-react';

export default function FloatingFeatures() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const WHATSAPP_NUMBER = '09661831963';
  const CALL_NUMBER = '09661831963';

  const triggerWhatsApp = () => {
    const text = 'Hello Rimjhim Medical, I am visiting your website and would like to ask a question regarding medicine availability.';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* 1. Desktop Floating WhatsApp & Call Buttons (hidden on mobile to prevent clutter with sticky CTA) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col gap-3">
        {/* Call Button */}
        <a
          href={`tel:${CALL_NUMBER}`}
          className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all flex items-center justify-center border border-blue-500/30 group"
          title="Call Pharmacist"
        >
          <Phone className="w-5 h-5 group-hover:animate-bounce" />
        </a>

        {/* WhatsApp Button */}
        <button
          onClick={triggerWhatsApp}
          className="w-12 h-12 bg-medical-green hover:bg-medical-green-dark text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all flex items-center justify-center border border-medical-green/35 group cursor-pointer"
          title="WhatsApp Chat"
        >
          <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </button>

        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-12 h-12 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all flex items-center justify-center border border-slate-700/50 cursor-pointer animate-in fade-in zoom-in duration-200"
            title="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 2. Mobile Floating Back to Top (Simpler positioning) */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-4 z-40 sm:hidden w-10 h-10 bg-slate-800 text-white rounded-full shadow-md flex items-center justify-center border border-slate-700 cursor-pointer animate-in fade-in duration-200"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* 3. Mobile-First Sticky Bottom CTA Bar (Only visible on screens < 640px) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 px-4 py-3 flex gap-3 shadow-2xl">
        {/* Phone Call CTA */}
        <a
          href={`tel:${CALL_NUMBER}`}
          className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-extrabold text-xs tracking-wider uppercase py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-slate-200/60 dark:border-slate-700"
        >
          <Phone className="w-4 h-4 text-medical-green" />
          Call Store
        </a>

        {/* WhatsApp Order CTA */}
        <button
          onClick={triggerWhatsApp}
          className="flex-2 bg-medical-green hover:bg-medical-green-dark text-white font-extrabold text-xs tracking-wider uppercase py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-medical-green/10 active:scale-95 transition-transform cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          Order Medicines
        </button>
      </div>
    </>
  );
}
