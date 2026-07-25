import React from 'react';
import { Shield, Users, Award, Landmark, CheckCircle, Heart, Zap, History } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Absolute Authenticity',
      desc: 'We enforce zero-tolerance for counterfeit products. 100% of our products are sourced directly from registered corporate clearinghouses.',
      icon: Shield,
      color: 'bg-medical-green/10 text-medical-green',
    },
    {
      title: 'Ethical Standards',
      desc: 'We follow state government pricing guidelines diligently. No artificial price manipulation, only honest medical services.',
      icon: Award,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Compassionate Care',
      desc: 'We understand the emotional and physical stress during healthcare emergencies. Our staff guides you with utmost empathy.',
      icon: Heart,
      color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    },
  ];

  const timelineEvents = [
    {
      year: '2018',
      title: 'Our Inception',
      desc: 'Founded Rimjhim Medical at 440, Hanuman Nagar, Gaya with the goal of fighting substandard medicine circulation in local markets.',
    },
    {
      year: '2020',
      title: 'Pandemic Lifeline',
      desc: 'Served as an essential frontline medical provider during global supply chain crises, maintaining safe stockpiles of masks, sanitizers, and oximeters.',
    },
    {
      year: '2022',
      title: 'Specialized Shelves Expansion',
      desc: 'Added dedicated sections for high-end Cardiac medicines, Insulin therapy, Pediatric care, and Surgical tools.',
    },
    {
      year: '2024',
      title: 'Gaya-Wide WhatsApp Delivery',
      desc: 'Launched same-day door delivery across Gaya town. Integrated digital medicine stock checks to save patients time.',
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 md:py-20 text-slate-800 dark:text-slate-200">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header Hero Area */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-medical-green font-bold text-xs tracking-widest uppercase block">
            About Rimjhim Medical
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
            Gaya's Standard of Pharmaceutical Trust
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            Rimjhim Medical has established an unyielding reputation for authentic retail drug dispensing in Hanuman Nagar, Gaya, Bihar. Since 2018, we have prioritised human wellbeing over commercial turnover.
          </p>
        </div>

        {/* Business Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 editorial-heading">
              <History className="w-5 h-5 text-medical-green" /> Our Business Story
            </h2>
            <div className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 space-y-4">
              <p>
                Rimjhim Medical commenced operations in 2018 with a humble objective: delivering authentic medical formulations to the citizens of Gaya, Bihar. Witnessing the rising prevalence of sub-standard medical distribution, our founders aimed to build a fully compliant, licensed drugstore centered on complete trust.
              </p>
              <p>
                Over the years, we have nurtured relationships with authorized national distributors representing trusted healthcare conglomerates like Cipla, Abbott, USV, Micro Labs, and Nestle. Our inventory system maintains rigid temperature boundaries to preserve the therapeutic properties of vaccines, liquids, and critical drugs.
              </p>
              <p>
                Today, Rimjhim Medical stands as a beacon of reliability, serving as a primary neighborhood wellness station for over 15,000 registered households in Gaya.
              </p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-2">
            <img 
              src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80" 
              alt="Rimjhim Medical Store Front Gaya" 
              referrerPolicy="no-referrer"
              className="w-full h-[320px] object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Mission, Vision & Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-medical-green tracking-wider uppercase">Our Mission</span>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">To supply 100% genuine medications safely</h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                To promote clinical wellbeing in Gaya by supplying 100% genuine daily drugs, medical equipment, and childcare supplements at transparent and ethical prices.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-medical-green font-bold text-xs">
              <CheckCircle className="w-4 h-4" /> Active Gaya Healthcare Initiative
            </div>
          </div>

          {/* Vision Card */}
          <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase">Our Vision</span>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Empowering every family with healthcare accessibility</h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                To transform Gaya's community healthcare standard by offering reliable medicine inventory access, fast doorstep delivery, and direct pharmaceutical counseling.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs">
              <CheckCircle className="w-4 h-4" /> Comprehensive Local Integration
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 editorial-heading">Our Core Pillars</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              How we behave and operate to support patient safety and health daily.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, idx) => (
              <div key={idx} className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${val.color}`}>
                  <val.icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm md:text-base text-slate-800 dark:text-slate-100 mb-2">{val.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Owner Message */}
        <div className="bg-medical-green text-white rounded-3xl p-8 md:p-12 relative overflow-hidden border border-transparent dark:border-medical-green/20 shadow-sm">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Users className="w-48 h-48" />
          </div>
          <div className="relative z-10 max-w-3xl space-y-6">
            <span className="text-xs font-bold tracking-widest uppercase text-white/80">Message From The Owner</span>
            <blockquote className="text-base md:text-xl font-medium italic leading-relaxed">
              "Healthcare is not just a commercial trade; it is a sacred community trust. At Rimjhim Medical, we do not view patients simply as consumers. We look at them as our close neighbors and dear family. Every single blister pack or baby product we dispense represents our absolute commitment to your family's safety and life."
            </blockquote>
            <div className="pt-2 border-t border-white/20 inline-block">
              <p className="font-bold text-sm md:text-base text-white">Pharmacist In-Charge</p>
              <p className="text-xs text-white/80 font-semibold uppercase tracking-wider">Rimjhim Medical Store, Gaya</p>
            </div>
          </div>
        </div>

        {/* Achievements & Timeline */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 editorial-heading">The Journey Timeline</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Our evolution as Hanuman Nagar's trusted health partner.</p>
          </div>
          <div className="max-w-3xl mx-auto relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 space-y-10">
            {timelineEvents.map((evt, idx) => (
              <div key={idx} className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-medical-green border-4 border-slate-50 dark:border-slate-950 group-hover:scale-125 transition-transform"></div>
                
                <span className="inline-block text-xs font-black px-2.5 py-0.5 rounded-full bg-medical-green/10 text-medical-green mb-2">
                  {evt.year}
                </span>
                <h4 className="font-bold text-sm md:text-base text-slate-800 dark:text-slate-100 mb-1">{evt.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{evt.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Store Highlights / Stats */}
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <span className="font-black text-4xl text-medical-green block mb-1">100%</span>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block">Licensed & Compliant</span>
          </div>
          <div className="border-y sm:border-y-0 sm:border-x border-slate-100 dark:border-slate-800 py-4 sm:py-0">
            <span className="font-black text-4xl text-medical-green block mb-1">15,000+</span>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block">Gaya Families Served</span>
          </div>
          <div>
            <span className="font-black text-4xl text-medical-green block mb-1">6-Hour</span>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block">Inventory Refills</span>
          </div>
        </div>

      </div>
    </div>
  );
}
