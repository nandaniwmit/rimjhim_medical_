import React, { useState } from 'react';
import { Send, Phone, Clock, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function WhatsAppOrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    medicine: '',
    prescription: 'No',
    message: '',
    preferredTime: 'Anytime (9:00 AM - 10:00 PM)',
  });

  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const WHATSAPP_NUMBER = '09661831963'; // Rimjhim Medical WhatsApp Number
  const BUSINESS_NAME = 'Rimjhim Medical';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPrescriptionFile(e.target.files[0]);
      setFormData((prev) => ({ ...prev, prescription: 'Yes' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.phone || !formData.medicine || !formData.address) {
      setError('Please fill in all mandatory fields (Name, Phone, Medicine, and Address).');
      return;
    }

    // Format message
    const formattedMessage = `Hello ${BUSINESS_NAME}, I would like to place a Medicine Order.

*Order Details:*
--------------------------------------
👤 *Customer Name:* ${formData.name}
📱 *Phone:* ${formData.phone}
✉️ *Email:* ${formData.email || 'N/A'}
💊 *Medicine Required:* ${formData.medicine}
📍 *Delivery Address:* ${formData.address}
📄 *Prescription:* ${formData.prescription}${prescriptionFile ? ` (Attached: ${prescriptionFile.name})` : ''}
⏰ *Preferred Time:* ${formData.preferredTime}
📝 *Notes/Message:* ${formData.message || 'None'}
--------------------------------------
_Form submitted via Rimjhim Medical Website_`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(formattedMessage)}`;
    
    // Track form submission
    setIsSubmitted(true);
    
    // Open WhatsApp link in a new tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 md:p-8 shadow-sm" id="order-form-section">
      <div className="mb-6">
        <span className="text-medical-green font-semibold text-xs tracking-wider uppercase block mb-1">
          Quick & Secure Delivery
        </span>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 editorial-heading">
          Order Medicines via WhatsApp
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Fill out this form and tap "Send via WhatsApp" to instantly share your prescription and requirements with our pharmacist. We deliver across Gaya, Bihar.
        </p>
      </div>

      {isSubmitted && (
        <div className="mb-6 bg-medical-green-light dark:bg-medical-green/10 border border-medical-green/20 p-4 rounded-xl flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-medical-green shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-medical-green text-sm">Order Form Ready!</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Your formatted message has been prepared and opened in WhatsApp. If it didn't open automatically, please check your popup blocker or click below to retry.
            </p>
            <button
              onClick={handleSubmit}
              className="mt-2 text-xs font-bold text-medical-green hover:text-medical-green-dark hover:underline flex items-center gap-1 cursor-pointer"
            >
              Retry WhatsApp Redirect
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/50 p-4 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          <p className="text-xs text-rose-700 dark:text-rose-400 font-medium">
            {error}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Customer Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Customer Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Mobile Number <span className="text-rose-500">*</span>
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
          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Email Address <span className="text-slate-400">(Optional)</span>
            </label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors"
              placeholder="yourname@gmail.com"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          {/* Preferred Delivery Time */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Preferred Delivery Time
            </label>
            <select
              name="preferredTime"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors appearance-none cursor-pointer"
              value={formData.preferredTime}
              onChange={handleInputChange}
            >
              <option value="Anytime (9:00 AM - 10:00 PM)">Anytime (9:00 AM - 10:00 PM)</option>
              <option value="Morning (9:00 AM - 1:00 PM)">Morning (9:00 AM - 1:00 PM)</option>
              <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
              <option value="Evening (5:00 PM - 10:00 PM)">Evening (5:00 PM - 10:00 PM)</option>
            </select>
          </div>
        </div>

        {/* Medicines Required */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
            Medicines & Healthcare Products Required <span className="text-rose-500">*</span>
          </label>
          <textarea
            name="medicine"
            required
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors resize-y"
            placeholder="List your required medicines and quantities (e.g. Paracetamol 650mg - 2 strips, Digene Liquid - 1 bottle)"
            value={formData.medicine}
            onChange={handleInputChange}
          />
        </div>

        {/* Delivery Address */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
            Delivery Address <span className="text-rose-500">*</span>
          </label>
          <textarea
            name="address"
            required
            rows={2}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors resize-y"
            placeholder="Enter your complete home address for delivery in Gaya"
            value={formData.address}
            onChange={handleInputChange}
          />
        </div>

        {/* Prescription Upload and Select */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Do you have a doctor's prescription?
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="prescription"
                  value="Yes"
                  checked={formData.prescription === 'Yes'}
                  onChange={handleInputChange}
                  className="accent-medical-green w-4 h-4"
                />
                Yes (Mandatory for Rx drugs)
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="prescription"
                  value="No"
                  checked={formData.prescription === 'No'}
                  onChange={handleInputChange}
                  className="accent-medical-green w-4 h-4"
                />
                No (OTC/Supplements)
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Upload Prescription Photo <span className="text-slate-400">(Optional)</span>
            </label>
            <div className="relative border border-dashed border-slate-200 dark:border-slate-800 hover:border-medical-green dark:hover:border-medical-green rounded-xl bg-slate-50 dark:bg-slate-950 p-2 text-center transition-colors">
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
                <FileText className="w-4 h-4 text-slate-400" />
                {prescriptionFile ? prescriptionFile.name : 'Choose image or PDF'}
              </span>
            </div>
          </div>
        </div>

        {/* Message Notes */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
            Any specific instructions or notes? <span className="text-slate-400">(Optional)</span>
          </label>
          <input
            type="text"
            name="message"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors"
            placeholder="e.g. Ring doorbell, bring change for ₹500, etc."
            value={formData.message}
            onChange={handleInputChange}
          />
        </div>

        {/* Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex-1 bg-medical-green hover:bg-medical-green-dark text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-medical-green/10 hover:shadow-medical-green/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
          >
            <Send className="w-4 h-4" />
            Send order via WhatsApp
          </button>
          
          <a
            href="tel:09661831963"
            className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
          >
            <Phone className="w-4 h-4" />
            Call Pharmacist Now
          </a>
        </div>
      </form>
    </div>
  );
}
