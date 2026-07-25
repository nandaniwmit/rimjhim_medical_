import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Clock, ExternalLink, Heart, Shield } from 'lucide-react';

export default function Footer() {
  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    
    let cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid'));
    }
    
    if (!cid) return;

    let visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);

    let sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = () => {
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, "").split("/").pop();
      return segment ? segment.split('?')[0] : 'Home';
    };

    const sendInitPayload = () => {
      const payload = {
        cid: cid, 
        visitor_id: visitorId, 
        session_id: sessionId,
        page_name: getPageName(), 
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent, 
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, { 
        method: 'POST', 
        mode: 'cors', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(payload) 
      }).catch(err => {});
    };

    const sendExitPayload = () => {
      const payload = { 
        cid: cid, 
        session_id: sessionId, 
        page_name: getPageName(), 
        action: 'page_change' 
      };
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, { 
          method: 'POST', 
          mode: 'cors', 
          headers: { 'Content-Type': 'application/json' }, 
          body: JSON.stringify(payload), 
          keepalive: true 
        }).catch(err => {});
      }
    };

    sendInitPayload();

    // === IDLE TIMEOUT LOGIC FOR REACT ===
    let idleTimer: NodeJS.Timeout;
    let isIdle = false;

    const resetIdleTimer = () => {
      if (isIdle) {
        isIdle = false;
        sendInitPayload(); // Wake up! Resume tracking
      }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isIdle = true;
        sendExitPayload(); // Inactive! Stop tracking
      }, 60000); // 60 Seconds
    };

    const activityEvents = ['mousemove', 'keydown', 'scroll', 'touchstart'];
    activityEvents.forEach(evt => document.addEventListener(evt, resetIdleTimer, { passive: true }));
    resetIdleTimer(); // Initialize idle timer
    // ====================================

    const handleLocationChange = () => {
      sendExitPayload();
      setTimeout(sendInitPayload, 100);
    };

    window.addEventListener('popstate', handleLocationChange);
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') { 
        sendExitPayload(); 
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', sendExitPayload);
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', sendExitPayload);
      activityEvents.forEach(evt => document.removeEventListener(evt, resetIdleTimer));
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 pt-16 pb-8 border-t border-slate-200/60 dark:border-slate-900" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand Information */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-medical-green rounded-xl flex items-center justify-center text-white font-extrabold text-lg">
              <span>+</span>
            </div>
            <div>
              <span className="font-bold text-xl text-slate-900 dark:text-white tracking-tight">Rimjhim <span className="text-medical-green">Medical</span></span>
              <p className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">Gaya, Bihar • Trusted Healthcare</p>
            </div>
          </div>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Your trusted medical store for 100% genuine medicines, baby care, surgical supplies, healthcare products, and wellness essentials in Gaya, Bihar.
          </p>
          <div className="flex items-center gap-2.5 text-xs text-slate-500 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-3.5 rounded-xl">
            <Shield className="w-4 h-4 text-medical-green shrink-0" />
            <span>ISO 9001:2015 Certified Partner & Licensed Drugstore. Reg. No: 823001-RX.</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-5">Useful Links</h4>
          <ul className="space-y-3 text-xs md:text-sm">
            <li>
              <Link to="/" className="hover:text-medical-green transition-colors flex items-center gap-1.5">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-medical-green transition-colors flex items-center gap-1.5">
                About Business
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-medical-green transition-colors flex items-center gap-1.5">
                Services & Pharmacy
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-medical-green transition-colors flex items-center gap-1.5">
                Store Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-medical-green transition-colors flex items-center gap-1.5">
                Contact & Find Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Working Hours */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-5">Working Hours</h4>
          <ul className="space-y-3.5 text-xs md:text-sm">
            <li className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
              <span className="text-slate-500 flex items-center gap-2"><Clock className="w-4 h-4 text-medical-green" /> Mon - Sat</span>
              <span className="font-semibold text-slate-900 dark:text-white">09:00 AM - 10:00 PM</span>
            </li>
            <li className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
              <span className="text-slate-500 flex items-center gap-2"><Clock className="w-4 h-4 text-medical-green" /> Sunday</span>
              <span className="font-semibold text-amber-600">10:00 AM - 06:00 PM</span>
            </li>
            <li className="text-xs text-medical-green flex items-start gap-1.5 bg-medical-green-light dark:bg-medical-green/5 p-2 rounded-lg border border-medical-green/20">
              <span className="font-bold">Note:</span> Home Delivery services are active from 10:00 AM to 08:00 PM.
            </li>
          </ul>
        </div>

        {/* Store Location Info */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-5">Store Information</h4>
          <ul className="space-y-4 text-xs md:text-sm">
            <li className="flex gap-2.5 items-start">
              <MapPin className="w-5 h-5 text-medical-green shrink-0 mt-0.5" />
              <span className="text-slate-500 dark:text-slate-400 leading-relaxed">
                440, Hanuman Nagar,<br />
                Gaya, Bihar 823001<br />
                <span className="text-xs text-medical-green font-medium">Near Hanuman Temple</span>
              </span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone className="w-5 h-5 text-medical-green shrink-0" />
              <a href="tel:09661831963" className="text-slate-900 dark:text-white hover:text-medical-green font-semibold transition-colors">
                +91 96618 31963
              </a>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail className="w-5 h-5 text-medical-green shrink-0" />
              <a href="mailto:rimjhimmedical@gmail.com" className="text-slate-500 dark:text-slate-400 hover:text-medical-green transition-colors">
                rimjhimmedical@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Map Embed or Quick Legal Area */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden p-1.5 border border-slate-200/50 dark:border-slate-800 shadow-sm">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.1118671404115!2d84.9922248!3d24.7876809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f32997b6fffff5%3A0xe1fb3a2420fcd5b8!2sHanuman%20Nagar%20Gaya%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            className="w-full h-40 border-0 rounded-xl grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-300" 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Rimjhim Medical Store Gaya Location Map"
          ></iframe>
        </div>
      </div>

      {/* Disclaimers & Licensing */}
      <div className="max-w-7xl mx-auto px-4 py-6 border-t border-slate-200/60 dark:border-slate-800 text-xs text-slate-400 space-y-2">
        <p>
          <strong>Disclaimer:</strong> Rimjhim Medical is a licensed pharmacy retail store. Medical information on this website is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified physician regarding any medical conditions.
        </p>
        <p>
          <strong>Drug License Info:</strong> DL No. GY-28319/20 & GY-28320/20. Prescription drugs require a valid physician's prescription uploaded or presented during pickup or delivery.
        </p>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-slate-200/60 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
        <div>
          &copy; {new Date().getFullYear()} <span className="text-slate-800 dark:text-white font-semibold">Rimjhim Medical</span>. All rights reserved.
        </div>
        
        <div className="flex gap-4">
          <Link to="/contact" className="hover:text-medical-green transition-colors">Privacy Policy</Link>
          <span>•</span>
          <Link to="/contact" className="hover:text-medical-green transition-colors">Terms of Service</Link>
          <span>•</span>
          <Link to="/contact" className="hover:text-medical-green transition-colors">Return Policy</Link>
        </div>

        <div className="flex items-center gap-1.5">
          <span>Developed with</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          <span>by</span>
          <a 
            href="https://main.webmakerit.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-medical-green hover:text-medical-green-dark font-bold flex items-center gap-1 group"
          >
            WMIT
            <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
