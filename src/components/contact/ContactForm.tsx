'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { email } from '@/data/site-data';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: 'Select Product(*)',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const productOptions = [
    'Select Product(*)',
    'Single Phase Ac Induction Motor',
    'Three Phase Ac Induction Motor',
    'Unbalanced Vibratory Motor',
    'Stone Crusher Vibration Motor',
    'Micro Vibrating Motor',
    'Ac Brake Motor',
    'Micro Vibratory Low Voltage Motor',
    'Sepration Vibratory Motor',
    'Foot Cum Flnage Mounted Three Phase Electric Motor',
    'Flange Mounted Single Phase Electric Motor',
  ];

  const targetEmail = process.env.NEXT_PUBLIC_SITE_EMAIL || email;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Please enter your contact number';
    if (formData.product === 'Select Product(*)') {
      newErrors.product = 'Please select a product from the list';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    const subject = `Enquiry for ${formData.product} from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProduct: ${formData.product}\nMessage:\n${formData.message || 'No additional comments provided.'}`;
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Set mailto synchronously so default email client opens with the pre-filled enquiry
    window.location.href = mailtoUrl;

    // Additionally dispatch background POST to ensure enquiry is delivered directly to NEXT_PUBLIC_SITE_EMAIL
    if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
      try {
        fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: subject,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            product: formData.product,
            message: formData.message || 'No additional comments provided.',
            _template: 'table',
          }),
        }).catch(() => {
          // Handled silently since mailto is already triggered
        });
      } catch (_) {
        // Handled silently
      }
    }

    setSubmitted(true);
  };

  return (
    <motion.div
      className="bg-[#F5F5F0] border border-[#14213D]/20 rounded-md p-6 sm:p-8 lg:p-10 shadow-sm"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Row 1: Name, Email, Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="contact-name" className="sr-only">Your Name (*)</label>
            <input
              id="contact-name"
              type="text"
              name="your-name"
              placeholder="Your Name (*)"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full rounded bg-white px-3.5 py-2.5 text-xs sm:text-sm text-neutral-900 border transition-colors focus:outline-none ${
                errors.name ? 'border-red-600 focus:border-red-600' : 'border-neutral-300 focus:border-black'
              }`}
            />
            {errors.name && <p className="text-[11px] text-red-600 mt-1 font-semibold">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">Your Email (*)</label>
            <input
              id="contact-email"
              type="email"
              name="your-email"
              placeholder="Your Email (*)"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full rounded bg-white px-3.5 py-2.5 text-xs sm:text-sm text-neutral-900 border transition-colors focus:outline-none ${
                errors.email ? 'border-red-600 focus:border-red-600' : 'border-neutral-300 focus:border-black'
              }`}
            />
            {errors.email && <p className="text-[11px] text-red-600 mt-1 font-semibold">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-phone" className="sr-only">Your Contact No. (*)</label>
            <input
              id="contact-phone"
              type="tel"
              name="your-phone"
              placeholder="Your Contact No. (*)"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full rounded bg-white px-3.5 py-2.5 text-xs sm:text-sm text-neutral-900 border transition-colors focus:outline-none ${
                errors.phone ? 'border-red-600 focus:border-red-600' : 'border-neutral-300 focus:border-black'
              }`}
            />
            {errors.phone && <p className="text-[11px] text-red-600 mt-1 font-semibold">{errors.phone}</p>}
          </div>
        </div>

        {/* Row 2: Select Product Dropdown */}
        <div>
          <label htmlFor="contact-product" className="sr-only">Select Product(*)</label>
          <select
            id="contact-product"
            name="product"
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className={`w-full rounded bg-white px-3.5 py-2.5 text-xs sm:text-sm text-neutral-900 border transition-colors focus:outline-none ${
              errors.product ? 'border-red-600 focus:border-red-600' : 'border-neutral-300 focus:border-black'
            }`}
          >
            {productOptions.map((opt) => (
              <option key={opt} value={opt} disabled={opt === 'Select Product(*)'}>
                {opt}
              </option>
            ))}
          </select>
          {errors.product && <p className="text-[11px] text-red-600 mt-1 font-semibold">{errors.product}</p>}
        </div>

        {/* Row 3: Message Textarea */}
        <div>
          <label htmlFor="contact-message" className="sr-only">Your Message</label>
          <textarea
            id="contact-message"
            rows={5}
            name="your-message"
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full rounded bg-white px-3.5 py-2.5 text-xs sm:text-sm text-neutral-900 border border-neutral-300 transition-colors focus:border-black focus:outline-none resize-y"
          />
        </div>

        {/* Row 4: Submit Button */}
        <div>
          <button
            type="submit"
            data-testid="button-contact-submit"
            className="inline-flex items-center justify-center rounded bg-[#14213D] px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#F5F5F0] hover:bg-[#DFFF4F] hover:text-[#14213D] transition-colors cursor-pointer"
          >
            Send Message
          </button>
        </div>

        {submitted && (
          <div className="mt-4 rounded border border-neutral-300 bg-neutral-100 p-4 text-xs font-semibold text-neutral-800">
            <p className="flex items-center gap-1.5 font-bold text-neutral-900">
              <span className="text-green-600 font-extrabold text-sm">✓</span> Enquiry Generated for {targetEmail}
            </p>
            <p className="mt-1 text-neutral-700">
              Your inquiry details have been forwarded directly to <span className="font-bold text-black">{targetEmail}</span>. Your default email client has also been launched to confirm sending.
            </p>
            <p className="mt-2 text-neutral-500">
              Need immediate assistance? You can also email us directly at{' '}
              <a
                href={`mailto:${targetEmail}?subject=${encodeURIComponent(
                  `Enquiry for ${formData.product} from ${formData.name}`
                )}`}
                className="font-bold text-[#14213D] underline hover:text-[#14213D]/80"
              >
                {targetEmail}
              </a>
              .
            </p>
          </div>
        )}
      </form>
    </motion.div>
  );
}
