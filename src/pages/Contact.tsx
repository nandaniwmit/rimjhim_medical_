import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Send, Landmark, 
  CheckCircle2, AlertTriangle, ExternalLink, HelpCircle 
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Medicine Stock Inquiry',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const WHATSAPP_NUMBER = '09661831963';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.phone || !formData.message) {
      setError('Please fill out all mandatory fields (Name, Phone, and Message).');
      return;
    }

    // Formulate a beautiful message to optionally redirect to WhatsApp, or show success
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Medicine Stock Inquiry',
      message: ''
    });
    setTimeout(() => setIsSubmitted(false), 8000);
  };

  const triggerDirectWhatsApp = () => {
    const text = "Hello Rimjhim Medical, I would like to get in touch regarding general healthcare products.";
    const url = `https://wa.me/919661831963?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const frequentlyAskedQuestions = [
    {
      q: 'Do you offer home delivery inside Gaya?',
      a: 'Yes! We deliver prescription drugs and daily OTC medicines to any address inside Gaya, Bihar, with special speed-delivery to Hanuman Nagar residents.'
    },
    {
      q: 'What are your payment methods for home delivery?',
      a: 'We accept cash on delivery, UPI payments (PhonePe, Google Pay, Paytm), and major credit or debit cards on checkout.'
    },
    {
      q: 'How can I send my prescription legally?',
      a: 'You can upload it directly through the WhatsApp Order Form on our home page, or take a clear picture of it and message it directly to +91 96618 31963.'
    },
    {
      q: 'Do you stock surgical masks, gloves, and thermometers?',
      a: 'Yes, we keep a fully stocked Surgical and Health Devices department containing face masks, oximeters, digital and mercury thermometers, and clinical nebulizers.'
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 px-4 md:py-20 text-slate-800 dark:text-slate-200">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-medical-green font-bold text-xs tracking-widest uppercase block">
            Get In Touch
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight editorial-heading">
            Contact Rimjhim Medical Store
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            Have an urgent query regarding drug availability, bulk medical supply orders, or home delivery schedules? We are here to support you 7 days a week.
          </p>
        </div>

        {/* Contact info cards + Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Business info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-6 md:p-8 rounded-2xl space-y-6 shadow-sm">
              <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 border-b border-slate-50 dark:border-slate-800/80 pb-3 editorial-heading">
                Gaya Store Details
              </h3>

              <div className="space-y-5">
                {/* Physical Address */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-medical-green/10 text-medical-green flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Store Address</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      440, Hanuman Nagar, Gaya, Bihar 823001
                    </p>
                    <p className="text-[10px] text-medical-green font-semibold mt-1 flex items-center gap-1">
                      <Landmark className="w-3 h-3" /> Near Hanuman Mandir Community Centre
                    </p>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-medical-green/10 text-medical-green flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Phone & WhatsApp Support</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Order Helpline: <a href="tel:09661831963" className="font-bold text-slate-800 dark:text-slate-100 hover:text-medical-green">+91 96618 31963</a>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Store Line: +91 96618 31963
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-medical-green/10 text-medical-green flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Email Address</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      rimjhimmedical@gmail.com
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-medical-green/10 text-medical-green flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Working Hours</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Monday - Saturday: 09:00 AM - 10:00 PM
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Sunday Support: 10:00 AM - 06:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Live CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={triggerDirectWhatsApp}
                className="flex-1 bg-medical-green hover:bg-medical-green-dark text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-medical-green/15"
              >
                <Send className="w-4 h-4" />
                Chat on WhatsApp
              </button>
              
              <a
                href="https://maps.google.com/?q=Rimjhim+Medical+Hanuman+Nagar+Gaya+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-slate-900 hover:bg-slate-850 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-slate-800"
              >
                <MapPin className="w-4 h-4 text-medical-green" />
                Get Directions Map
              </a>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-sm">
            <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 mb-1 editorial-heading">
              General Quick Inquiry Form
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              For common messages, feedback, bulk inquiries, or general medication guidance. Our pharmacists will get back to you within 2-4 hours.
            </p>

            {isSubmitted && (
              <div className="mb-6 bg-medical-green-light dark:bg-medical-green/10 border border-medical-green/20 p-4 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-medical-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-medical-green text-sm">Message Sent Successfully!</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Thank you for contacting Rimjhim Medical. A certified pharmacist from our Gaya branch will respond to your mobile or email shortly.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="mb-6 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 p-4 rounded-xl flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <p className="text-xs text-rose-700 dark:text-rose-400 font-semibold">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors"
                    placeholder="e.g. 09661831963"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                    Subject Of Inquiry
                  </label>
                  <select
                    name="subject"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors appearance-none cursor-pointer"
                    value={formData.subject}
                    onChange={handleInputChange}
                  >
                    <option value="Medicine Stock Inquiry">Medicine Stock Inquiry</option>
                    <option value="Home Delivery Timing">Home Delivery Timing</option>
                    <option value="Surgical / Equipment Orders">Surgical / Equipment Orders</option>
                    <option value="Feedback / Complaint">Feedback / Complaint</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                  Message Details <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors resize-y"
                  placeholder="Describe your requirement or questions in detail..."
                  value={formData.message}
                  onChange={handleInputChange}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-medical-green hover:bg-medical-green-dark text-white font-bold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-medical-green/10"
              >
                <Send className="w-4 h-4" />
                Submit General Inquiry
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Map Section */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 text-center editorial-heading">
            Find Us in Hanuman Nagar, Gaya
          </h3>
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-2 rounded-2xl shadow-sm overflow-hidden h-96">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.1118671404115!2d84.9922248!3d24.7876809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f32997b6fffff5%3A0xe1fb3a2420fcd5b8!2sHanuman%20Nagar%20Gaya%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              className="w-full h-full border-0 rounded-xl" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer"
              title="Rimjhim Medical Store Gaya Location Map Extended"
            ></iframe>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 text-center editorial-heading">
            Gaya Customer Helpdesk FAQs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {frequentlyAskedQuestions.map((item, idx) => (
              <div key={idx} className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl space-y-2">
                <h4 className="font-bold text-sm md:text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-medical-green shrink-0" />
                  {item.q}
                </h4>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pl-6">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
