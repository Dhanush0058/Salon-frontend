import { useState, useEffect } from 'react';
import { CheckCircle2, Calendar, Clock, AlertCircle, MessageCircle } from 'lucide-react';
import { SERVICES, TIME_SLOTS, CONTACT_INFO } from '../data/salonData';
import { useCallHandler } from './CallToastProvider';

function buildWhatsAppBookingUrl(data) {
  const lines = [
    'Hello Decorous by Poorna, I would like to book an appointment:',
    '',
    `• Name: ${data.fullName.trim()}`,
    `• Phone: ${data.phone.trim()}`,
    ...(data.email.trim() ? [`• Email: ${data.email.trim()}`] : []),
    `• Service: ${data.service}`,
    `• Preferred Date: ${data.date}`,
    `• Preferred Time: ${data.time}`,
    ...(data.requests.trim() ? [`• Special Requests: ${data.requests.trim()}`] : []),
  ];
  return `https://wa.me/91${CONTACT_INFO.phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function BookingForm({ selectedService }) {
  const handleCallClick = useCallHandler();
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: selectedService || SERVICES[0].title,
    date: today,
    time: TIME_SLOTS[0],
    requests: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = formData.phone.replace(/\D/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (cleanedPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (formData.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
      if (!emailOk) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.service) {
      nextErrors.service = 'Please select a service.';
    }

    if (!formData.date) {
      nextErrors.date = 'Please choose a preferred date.';
    }

    if (!formData.time) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const whatsappBookingUrl = buildWhatsAppBookingUrl(formData);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    window.open(whatsappBookingUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      service: selectedService || SERVICES[0].title,
      date: today,
      time: TIME_SLOTS[0],
      requests: '',
    });
  };

  return (
    <section id="booking" className="py-24 sm:py-28 bg-[#0E0E0E] border-t border-[#2E2E2E]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
            Reserve Your Visit
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Book an Appointment
          </h2>
          <p className="mt-4 text-[#B3B3B3] text-sm sm:text-base">
            Select your preferred service and slot. Open daily from 10:00 AM to 9:00 PM.
          </p>
        </div>

        <div className="rounded-3xl bg-[#1C1C1C] border border-[#2E2E2E] p-6 sm:p-10 shadow-2xl shadow-black/50">
          {submitted ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-white text-[#0E0E0E] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Appointment Request Received
              </h3>
              <p className="text-[#B3B3B3] max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
                Thank you, <span className="text-white font-medium">{formData.fullName}</span>. Our
                front desk at Decorous by Poorna will call you within{' '}
                <span className="text-white font-semibold">2 hours</span> on{' '}
                <span className="text-white font-medium">{formData.phone}</span> to confirm your{' '}
                <span className="text-white font-medium">{formData.service}</span> appointment on{' '}
                <span className="text-white font-medium">{formData.date}</span> at{' '}
                <span className="text-white font-medium">{formData.time}</span>.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-[#0E0E0E] text-sm font-semibold hover:bg-[#E5E5E5] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-7 py-3 rounded-full border border-[#2E2E2E] bg-[#222222] text-white text-sm font-medium hover:border-white/40 transition-colors cursor-pointer"
                >
                  Book Another Appointment
                </button>
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={handleCallClick}
                  className="px-7 py-3 rounded-full border border-[#2E2E2E] bg-[#141414] text-white text-sm font-medium hover:border-white/40 transition-colors"
                >
                  Call {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs uppercase tracking-[0.14em] text-[#B3B3B3] font-medium mb-2"
                  >
                    Full Name <span className="text-white">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#141414] border ${
                      errors.fullName ? 'border-white' : 'border-[#2E2E2E]'
                    } text-white placeholder-[#6B6B6B] text-sm focus:outline-none focus:border-white transition-colors`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs uppercase tracking-[0.14em] text-[#B3B3B3] font-medium mb-2"
                  >
                    Phone Number <span className="text-white">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 7207553303"
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#141414] border ${
                      errors.phone ? 'border-white' : 'border-[#2E2E2E]'
                    } text-white placeholder-[#6B6B6B] text-sm focus:outline-none focus:border-white transition-colors`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Email (Optional) */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs uppercase tracking-[0.14em] text-[#B3B3B3] font-medium mb-2"
                  >
                    Email <span className="text-[#6B6B6B] normal-case">(optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#141414] border ${
                      errors.email ? 'border-white' : 'border-[#2E2E2E]'
                    } text-white placeholder-[#6B6B6B] text-sm focus:outline-none focus:border-white transition-colors`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Select Service */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs uppercase tracking-[0.14em] text-[#B3B3B3] font-medium mb-2"
                  >
                    Select Service <span className="text-white">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full min-w-0 px-4 py-3.5 rounded-xl bg-[#141414] border border-[#2E2E2E] text-white text-sm focus:outline-none focus:border-white transition-colors"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="date"
                    className="block text-xs uppercase tracking-[0.14em] text-[#B3B3B3] font-medium mb-2"
                  >
                    Preferred Date <span className="text-white">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#B3B3B3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={today}
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full min-w-0 pl-11 pr-4 py-3.5 rounded-xl bg-[#141414] border ${
                        errors.date ? 'border-white' : 'border-[#2E2E2E]'
                      } text-white text-sm focus:outline-none focus:border-white transition-colors`}
                    />
                  </div>
                  {errors.date && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label
                    htmlFor="time"
                    className="block text-xs uppercase tracking-[0.14em] text-[#B3B3B3] font-medium mb-2"
                  >
                    Preferred Time <span className="text-white">*</span>
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#B3B3B3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#141414] border border-[#2E2E2E] text-white text-sm focus:outline-none focus:border-white transition-colors"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label
                  htmlFor="requests"
                  className="block text-xs uppercase tracking-[0.14em] text-[#B3B3B3] font-medium mb-2"
                >
                  Special Requests <span className="text-[#6B6B6B] normal-case">(optional)</span>
                </label>
                <textarea
                  id="requests"
                  name="requests"
                  rows={3}
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="Any stylist preference, skin sensitivity, or occasion details..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#141414] border border-[#2E2E2E] text-white placeholder-[#6B6B6B] text-sm focus:outline-none focus:border-white transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-white text-[#0E0E0E] hover:bg-[#E5E5E5] active:scale-[0.99] text-sm sm:text-base font-semibold tracking-wide transition-all duration-200 cursor-pointer"
              >
                Confirm Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
