import React from 'react';
import { 
  Pill, Heart, Eye, Sparkles, Activity, ShieldAlert, Baby, ShoppingBag, 
  ChevronRight, Phone, Send, Info, Layers, RefreshCw
} from 'lucide-react';
import MedicineStockChecker from '../components/MedicineStockChecker';

export default function Services() {
  const serviceCategories = [
    {
      id: 'prescription',
      title: 'Prescription Medicines (Rx)',
      desc: 'Expertly managed prescription drugs across cardiology, diabetology, neurology, and critical therapies. Sourced direct and monitored strictly for chemical integrity.',
      icon: Pill,
      color: 'bg-medical-green/10 text-medical-green',
      items: ['Diabetes (Metformin, Glimepiride)', 'Cardiology (Atorvastatin, Amlodipine)', 'Antibiotics (Amoxicillin, Azithromycin)', 'Respiratory Care & Inhalers'],
    },
    {
      id: 'otc',
      title: 'OTC Medicines',
      desc: 'Trusted, certified non-prescription drugs for immediate symptomatic relief from colds, coughs, standard pain, and indigestion.',
      icon: ShieldAlert,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
      items: ['Antacids & Gas Relief (Digene, Eno)', 'Pain Relievers (Dolo, Combiflam)', 'Cough Syrups & Lozenges', 'Allergy Relief (Okacet, Cetirizine)'],
    },
    {
      id: 'baby-care',
      title: 'Baby Care & Nutrition',
      desc: 'Gentle, sterile skincare products, infant formulas, and hygiene accessories to nurture and support your child\'s health safely.',
      icon: Baby,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      items: ['Infant Formulas (Lactogen, Cerelac)', 'Baby Skincare (Johnson\'s, Himalaya)', 'Hypoallergenic Baby Wipes', 'Nappies & Diapers (Huggies, Pampers)'],
    },
    {
      id: 'supplements',
      title: 'Supplements & Vitamins',
      desc: 'Strengthen your core immunity with professional-grade multivitamin formulas, calcium supplements, protein powders, and herbal concentrates.',
      icon: Sparkles,
      color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
      items: ['Multivitamins (Zincovit, Revital)', 'Calcium & Vitamin D3', 'Whey & Herbal Protein Powders', 'Omega-3 Fish Oil Capsules'],
    },
    {
      id: 'devices',
      title: 'Health Devices & Diagnostics',
      desc: 'Calibrated diagnostic devices designed for precise home tracking of critical metrics like blood glucose, pulse, temperature, and blood pressure.',
      icon: Activity,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      items: ['Digital BP Monitors (Omron)', 'Glucometers & Test Strips', 'Infrared & Digital Thermometers', 'Oximeters & Vaporizers'],
    },
    {
      id: 'equipment',
      title: 'Surgical & Medical Equipment',
      desc: 'Standard surgical tools, sterile wraps, disposables, wound-care accessories, and orthopedic braces for clinic and home convalescence.',
      icon: Layers,
      color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
      items: ['Disposable Syringes & Cannulas', 'Wound Dressings & Cotton Rollers', 'Orthopedic Crepe Bandages', 'Surgical Face Masks & Gloves'],
    },
    {
      id: 'personal-care',
      title: 'Personal Care & Hygiene',
      desc: 'Approved dermatological face washes, therapeutic hair oils, medical soaps, oral hygiene setups, and everyday grooming aids.',
      icon: Eye,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
      items: ['Medicated Anti-Dandruff Soaps', 'Dermatologist Face Washes', 'Antiseptic Liquids (Dettol, Savlon)', 'Advanced Oral Care Toothpastes'],
    },
    {
      id: 'home-care',
      title: 'Elderly & Home Care Support',
      desc: 'Comfortable aids designed to maintain dignity and ease for elderly patients requiring support, including adult diapers and bed protector underpads.',
      icon: Heart,
      color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      items: ['Premium Adult Diapers', 'Waterproof Bed Protector Pads', 'Wound Bed Sore Creams', 'Antiseptic Cleansing Sprays'],
    },
  ];

  const triggerWhatsAppInquiry = (categoryName: string) => {
    const text = `Hello Rimjhim Medical, I am inquiring about the availability of products in your "${categoryName}" category. Please let me know how to order.`;
    const url = `https://wa.me/919661831963?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 md:py-20 text-slate-800 dark:text-slate-200">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-medical-green font-bold text-xs tracking-widest uppercase block">
            Our Offerings
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
            Our Healthcare Categories & Services
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            Rimjhim Medical maintains comprehensive stocks across multiple healthcare sectors. We guarantee temperature-controlled storage, authentic branding, and licensed dispensing.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((category) => (
            <div 
              key={category.id} 
              className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6 md:p-8 space-y-5">
                {/* Icon Header */}
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${category.color}`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 group-hover:text-medical-green transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {category.desc}
                </p>

                {/* Sub-items List */}
                <div className="space-y-2 pt-2 border-t border-slate-50 dark:border-slate-800/60">
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Typical Products Stocked:</p>
                  <ul className="grid grid-cols-1 gap-1.5">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                        <ChevronRight className="w-3.5 h-3.5 text-medical-green shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Area */}
              <div className="p-6 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                <button
                  onClick={() => triggerWhatsAppInquiry(category.title)}
                  className="flex-1 bg-medical-green hover:bg-medical-green-dark text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Inquire Stock
                </button>
                <a
                  href="tel:09661831963"
                  className="bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold py-2.5 px-3 rounded-xl text-xs border border-slate-200 dark:border-slate-700 flex items-center justify-center"
                  aria-label="Call about this category"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Live Medicine Stock Utility */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 editorial-heading">Looking For Something Specific?</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Use our live stock look-up utility below to verify current inventory status.</p>
          </div>
          <MedicineStockChecker />
        </div>

        {/* Bottom Callout Info Banner */}
        <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-slate-800 dark:text-slate-200">Prescription Verification Process:</p>
            <p>
              In compliance with local drug regulations in Gaya, prescription drugs classified under Schedule H, H1 or X cannot be dispensed without a registered practitioner's physical or electronic prescription. For urgent deliveries, please send a snap of the prescription via WhatsApp; our staff will review it immediately.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
