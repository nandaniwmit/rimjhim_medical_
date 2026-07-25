import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Send, MapPin, ArrowRight, CheckCircle2, 
  ShieldCheck, Award, Heart, HelpCircle, 
  BookOpen, Plus, Minus, Mail, HelpCircle as HelpIcon, Sparkles, AlertTriangle
} from 'lucide-react';
import MedicineStockChecker from '../components/MedicineStockChecker';
import WhatsAppOrderForm from '../components/WhatsAppOrderForm';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 5000);
    }
  };

  const whyChooseUsData = [
    {
      title: '100% Genuine Medicines',
      description: 'We procure direct from authorized pharmaceutical distributors. No counterfeit risks.',
      icon: ShieldCheck,
      color: 'bg-medical-green/10 text-medical-green'
    },
    {
      title: 'Licensed & Trusted Since 2018',
      description: 'Gaya\'s highly rated retail drugstore serving over 15,000 satisfied families.',
      icon: Award,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
    },
    {
      title: 'Superfast Delivery in Gaya',
      description: 'Same-day home delivery across Gaya, Hanuman Nagar, and surrounding suburbs within hours.',
      icon: Send,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
    },
    {
      title: 'Always Affordable MRP',
      description: 'Genuine medicines and healthcare equipment offered at flat rates and ethical discounts.',
      icon: Heart,
      color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
    }
  ];

  const featuredServices = [
    {
      title: 'Prescription Dispensing',
      desc: 'Accurate and safe dispensing of prescription drugs by expert pharmacists.',
      img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Baby Care & Nutrition',
      desc: 'Top quality baby formula, custom diapers, body care, and growth supplements.',
      img: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Healthcare Devices',
      desc: 'Digital BP monitors, trusted thermometers, nebulizers, and testing kits.',
      img: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const popularProductCategories = [
    { name: 'OTC Medicines', count: '120+ Items', color: 'bg-medical-green-light dark:bg-medical-green/10 text-medical-green' },
    { name: 'Surgical Supplies', count: '45+ Items', color: 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300' },
    { name: 'Supplements & Vitamins', count: '90+ Items', color: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300' },
    { name: 'Diabetes Care', count: '60+ Items', color: 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300' }
  ];

  const customerReviews = [
    {
      author: 'Rajesh Kumar',
      text: 'Rimjhim Medical is our absolute go-to pharmacy in Hanuman Nagar. They always have rare prescription drugs in stock or arrange them within a day. Very honest team.',
      rating: 5,
      date: '2 months ago'
    },
    {
      author: 'Priya Singh',
      text: 'Excellent WhatsApp home delivery service. I ordered my father\'s diabetes medicine and a digital BP machine, got them delivered at our doorstep in 2 hours flat!',
      rating: 5,
      date: '1 month ago'
    }
  ];

  const faqs = [
    {
      q: 'Do you deliver medicines at home in Gaya?',
      a: 'Yes, we provide direct same-day home delivery across Hanuman Nagar, Gaya town, and adjacent locations. Simply complete the WhatsApp Order Form below or send us your prescription directly.'
    },
    {
      q: 'Are your medicines 100% genuine?',
      a: 'Absolutely. We strictly enforce a direct-from-source policy, procuring all life-saving and daily drugs exclusively from authorized pharmaceutical corporate channels.'
    },
    {
      q: 'Is a prescription mandatory to purchase medicines?',
      a: 'For Scheduled drugs (marked Rx), a valid doctor\'s prescription is legally required. However, for standard OTC painkillers, daily nutritional supplements, and baby care items, no prescription is needed.'
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-200">
      
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-16 md:py-24 px-4 border-b border-slate-200/50 dark:border-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-medical-green/5 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="accent-pill">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Genuine Medicines Only • Gaya</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white editorial-heading">
              Your Trusted <br/>
              <span className="text-medical-green">Health Partner</span> in Gaya.
            </h1>
            
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed max-w-xl">
              Providing genuine medicines, healthcare products, surgical supplies, baby care, personal care and daily medical essentials at affordable prices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="tel:09661831963"
                className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold px-6 py-3.5 rounded-full shadow-sm transition-all duration-200 flex items-center gap-2 text-xs uppercase tracking-wider"
              >
                <Phone className="w-4 h-4 text-medical-green" />
                Call Now (+91 9661831963)
              </a>
              
              <a 
                href="#order-form-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('order-form-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-medical-green hover:bg-medical-green-dark text-white font-semibold px-6 py-3.5 rounded-full shadow-sm transition-all duration-200 flex items-center gap-2 text-xs uppercase tracking-wider"
              >
                <Send className="w-4 h-4" />
                WhatsApp Order Form
              </a>

              <a 
                href="https://maps.google.com/?q=Rimjhim+Medical+Hanuman+Nagar+Gaya+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 font-semibold px-6 py-3.5 rounded-full transition-colors flex items-center gap-2 text-xs uppercase tracking-wider"
              >
                <MapPin className="w-4 h-4 text-medical-green" />
                Get Directions Map
              </a>
            </div>

            {/* Local Stats bar */}
            <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800/80 flex flex-wrap gap-x-8 gap-y-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-medical-green" />
                <span>100% Genuine Certified Drugs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-medical-green" />
                <span>Gaya-wide Same Day Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-medical-green" />
                <span>Licensed Pharmacists</span>
              </div>
            </div>
          </div>

          {/* Hero Decorative Visual - Clean Glass-panel displaying premium medical layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[440px] lg:max-w-none">
              {/* Outer soft shadow rather than extreme blue/purple glow */}
              <div className="absolute -inset-1.5 bg-medical-green/10 rounded-[30px] blur-xl opacity-60"></div>
              
              {/* Main Image Frame - mathematically aligned corner radius */}
              <div className="relative rounded-[24px] overflow-hidden shadow-xl border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 p-2">
                <div className="rounded-[18px] overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80" 
                    alt="Rimjhim Medical Store Gaya Stock" 
                    referrerPolicy="no-referrer"
                    className="w-full h-[360px] object-cover"
                  />
                  
                  {/* Floating pill tag */}
                  <div className="absolute top-4 right-4 bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md text-white font-bold text-[10px] tracking-wider uppercase px-3.5 py-1.5 rounded-full border border-white/10 shadow-md">
                    Licensed Drugstore
                  </div>

                  {/* Bottom overlay badge using flat depth with clear hierarchy */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 dark:bg-slate-950/95 backdrop-blur-md p-4 rounded-xl border border-white/10 text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-white text-sm">Gaya Branch Open</span>
                      <span className="text-medical-green font-semibold flex items-center gap-1.5 bg-medical-green/10 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical-green animate-ping"></span> Live Now
                      </span>
                    </div>
                    <p className="text-slate-300">Visit us at 440, Hanuman Nagar, Gaya, Bihar. Reliable medicine inventory guaranteed.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short About Preview */}
      <section className="py-16 px-4 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
              Our Story
            </span>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight mb-5 editorial-heading">
              Serving Gaya with Care, Ethics, & Pure Integrity
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base mb-6">
              Rimjhim Medical has grown to become Gaya's most reliable retail pharmacy. Located centrally at Hanuman Nagar, we bridge the gap between quality medication and patient affordability. Every product on our shelves undergoes systematic inventory inspections to guarantee therapeutic reliability.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                <span className="block font-black text-3xl text-medical-green">100%</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider block mt-1">
                  Genuine Drugs
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                <span className="block font-black text-3xl text-medical-green">15K+</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider block mt-1">
                  Families Happy
                </span>
              </div>
            </div>
            <Link 
              to="/about" 
              className="inline-flex items-center gap-1.5 text-sm font-bold text-medical-green hover:text-medical-green-dark transition-colors"
            >
              Read full business story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-emerald-500/5 rounded-[2rem] blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80" 
              alt="Pharmacist dispensing medicines" 
              referrerPolicy="no-referrer"
              className="w-full h-[320px] object-cover rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 relative z-10"
            />
          </div>
        </div>
      </section>

      {/* 3. Real-time Inventory Checker */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
              Instant Lookup
            </span>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
              Medicine Stock Availability
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Find brand names, pricing, and active quantities instantly before dropping by. Simple, honest, and completely transparent.
            </p>
          </div>

          <MedicineStockChecker />
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-16 px-4 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
              The Rimjhim Promise
            </span>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
              Why We Are Gaya's Preferred Drugstore
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Setting high professional benchmarks for clinical safety, product availability, and customer care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUsData.map((benefit, idx) => (
              <div 
                key={idx} 
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${benefit.color}`}>
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Services (Max 3) */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
            <div>
              <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
                Services Provided
              </span>
              <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
                Our Primary Care Capabilities
              </h2>
            </div>
            <div>
              <Link 
                to="/services" 
                className="inline-flex items-center gap-1 text-sm font-bold text-medical-green hover:underline"
              >
                View all services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((srv, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all"
              >
                <img 
                  src={srv.img} 
                  alt={srv.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-48 object-cover" 
                />
                <div className="p-5">
                  <h3 className="font-bold text-base text-slate-800 dark:text-slate-100 mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Popular Categories */}
      <section className="py-16 px-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
              Browse Categories
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
              Fully Stocked Pharmacy Sections
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularProductCategories.map((cat, idx) => (
              <div 
                key={idx} 
                className={`p-5 rounded-2xl ${cat.color} border border-slate-100 dark:border-slate-800 flex flex-col justify-between items-start h-28 hover:scale-[1.02] transition-transform`}
              >
                <span className="text-sm font-bold leading-tight">{cat.name}</span>
                <span className="text-xs font-semibold opacity-75">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WhatsApp Order Form Section */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-4xl mx-auto">
          <WhatsAppOrderForm />
        </div>
      </section>

      {/* 8. Customer Reviews Preview */}
      <section className="py-16 px-4 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
              Patient Testimonials
            </span>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
              What Gaya Residents Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {customerReviews.map((rev, idx) => (
              <div 
                key={idx} 
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 italic text-sm leading-relaxed">
                    "{rev.text}"
                  </p>
                </div>
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-100">{rev.author}</span>
                  <span className="text-slate-400">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link 
              to="/about" 
              className="inline-flex items-center gap-1 text-sm font-bold text-medical-green hover:underline"
            >
              Learn about our standards
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ Preview */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
              Help & Support
            </span>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
              Frequently Answered Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-5 py-4 font-bold text-sm md:text-base text-slate-800 dark:text-slate-100 flex justify-between items-center gap-4 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {activeFaq === idx ? <Minus className="w-4 h-4 shrink-0 text-medical-green" /> : <Plus className="w-4 h-4 shrink-0 text-medical-green" />}
                </button>
                {activeFaq === idx && (
                  <div className="px-5 pb-4 text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50/50 dark:border-slate-800/50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link 
              to="/contact" 
              className="text-sm font-bold text-medical-green hover:underline"
            >
              Have a different question? Read the full FAQ on our Contact Page
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Health Tips Preview */}
      <section className="py-16 px-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-medical-green font-bold text-xs tracking-widest uppercase block mb-2">
              Wellness Blog
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
              Daily Health & Wellness Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-medical-green uppercase tracking-widest block mb-2">Prescription Safety</span>
              <h3 className="font-bold text-base text-slate-800 dark:text-slate-100 mb-2">Understanding Drug Interactions & Warnings</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                Always ensure you share your historic medicinal records with our Gaya pharmacists when buying schedule prescriptions.
              </p>
              <Link to="/services" className="text-xs font-bold text-medical-green hover:underline inline-flex items-center gap-1">
                Browse Drug Categories <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-medical-green uppercase tracking-widest block mb-2">Home Wellness</span>
              <h3 className="font-bold text-base text-slate-800 dark:text-slate-100 mb-2">How to Properly Store Daily Medications</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                Keep dry tablets away from moist bathroom areas and store syrup formulations below 25°C to preserve pharmaceutical efficacy.
              </p>
              <Link to="/services" className="text-xs font-bold text-medical-green hover:underline inline-flex items-center gap-1">
                Browse Daily OTC Medicines <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Newsletter section */}
      <section className="py-16 px-4 bg-medical-green text-white border-t border-medical-green-dark">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-white/80 font-bold text-xs uppercase tracking-widest">Stay Updated</span>
          <h2 className="text-3xl font-bold editorial-heading">Subscribe to our Gaya Wellness Letter</h2>
          <p className="text-white/90 text-sm max-w-xl mx-auto">
            Get monthly healthcare advice, medicine safety alerts, stock availability updates, and vaccination camp notifications directly in your inbox.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              required
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 dark:bg-slate-900 border border-white/20 dark:border-slate-800 text-white placeholder-slate-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
            />
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl transition-all text-sm cursor-pointer whitespace-nowrap"
            >
              Sign Up
            </button>
          </form>

          {newsletterSuccess && (
            <p className="text-xs text-slate-900 font-bold animate-pulse">
              🎉 Thank you for subscribing! Check your inbox for confirmation.
            </p>
          )}
        </div>
      </section>

    </div>
  );
}
