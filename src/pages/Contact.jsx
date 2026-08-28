import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Send, ArrowRight, BadgeCheck } from 'lucide-react';
import schoolInfo from '../data/schoolInfo';
import { useScrollReveal } from '../hooks/useScrollReveal';
import schoolBuilding from '../assets/images/school-building.jpg';

// ─── Contact Form ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.phone.trim())   e.phone   = 'Phone number is required';
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <BadgeCheck className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-navy-900 mb-2">Message Sent</h3>
        <p className="text-gray-500 max-w-md mx-auto">Thank you for reaching out. We will get back to you as soon as possible.</p>
        <button onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', subject: '', message: '' }); }} className="btn-primary mt-6">Send Another Message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="form-label">Full Name <span className="text-red-500">*</span></label>
          <input id="contact-name" name="name" type="text" value={form.name} onChange={handleChange} className={`form-input ${errors.name ? 'border-red-400' : ''}`} placeholder="Your full name" autoComplete="name" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-phone" className="form-label">Phone Number <span className="text-red-500">*</span></label>
          <input id="contact-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={`form-input ${errors.phone ? 'border-red-400' : ''}`} placeholder="+91 XXXXX XXXXX" autoComplete="tel" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="form-label">Email Address</label>
        <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} className={`form-input ${errors.email ? 'border-red-400' : ''}`} placeholder="your@email.com" autoComplete="email" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="contact-subject" className="form-label">Subject <span className="text-red-500">*</span></label>
        <input id="contact-subject" name="subject" type="text" value={form.subject} onChange={handleChange} className={`form-input ${errors.subject ? 'border-red-400' : ''}`} placeholder="e.g. Admission Enquiry" />
        {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
      </div>
      <div>
        <label htmlFor="contact-message" className="form-label">Message <span className="text-red-500">*</span></label>
        <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} rows={5} className={`form-input resize-none ${errors.message ? 'border-red-400' : ''}`} placeholder="Write your message here..." />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto justify-center text-base px-8 py-3.5">
        <Send className="w-4 h-4" />
        Send Message
      </button>
    </form>
  );
}

export default function Contact() {
  const ref = useScrollReveal();

  useEffect(() => {
    document.title = 'Contact Us | Don Bosco School, Itchiputhur';
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy-900 py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={schoolBuilding} alt="" className="w-full h-full object-cover" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 bg-navy-900/80" />
        <div className="container-max relative z-10 text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Reach Out</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Contact Us</h1>
          <p className="text-navy-200 text-lg">We would love to hear from you. Get in touch with Don Bosco School.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-py bg-white">
        <div className="container-max">
          <div ref={ref} className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">

            {/* Left — Info */}
            <div className="lg:col-span-2">
              <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3">School Information</p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-900 mb-2">Get in Touch</h2>
              <div className="flex items-center gap-2 mb-6">
                <span className="block w-10 h-1 bg-gold-500 rounded-full" />
                <span className="block w-4 h-1 bg-gold-300 rounded-full" />
              </div>

              <div className="space-y-5 mb-8">
                {/* Address */}
                <div className="flex items-start gap-4 p-4 bg-cream-50 rounded-xl border border-cream-200">
                  <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-navy-900 font-semibold text-sm mb-1">School Address</p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Don Bosco School<br />
                      Itchiputhur, Tamil Nadu, India
                      {schoolInfo.location.pincode && <><br />{schoolInfo.location.pincode}</>}
                    </p>
                    {!schoolInfo.location.fullAddress.includes('Post') && (
                      <p className="text-xs text-amber-600 mt-1 italic">Full address — to be updated</p>
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 p-4 bg-cream-50 rounded-xl border border-cream-200">
                  <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-navy-900 font-semibold text-sm mb-1">Phone</p>
                    {schoolInfo.contact.phone ? (
                      <a href={`tel:${schoolInfo.contact.phone}`} className="text-gray-600 text-sm hover:text-navy-900 transition-colors">
                        {schoolInfo.contact.phone}
                      </a>
                    ) : (
                      <p className="text-amber-600 text-sm italic">Phone number — coming soon</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-4 bg-cream-50 rounded-xl border border-cream-200">
                  <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-navy-900 font-semibold text-sm mb-1">Email</p>
                    {schoolInfo.contact.email ? (
                      <a href={`mailto:${schoolInfo.contact.email}`} className="text-gray-600 text-sm hover:text-navy-900 transition-colors break-all">
                        {schoolInfo.contact.email}
                      </a>
                    ) : (
                      <p className="text-amber-600 text-sm italic">Email address — coming soon</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-card">
                {schoolInfo.mapEmbedUrl ? (
                  <iframe
                    src={schoolInfo.mapEmbedUrl}
                    title="Don Bosco School location on Google Maps"
                    width="100%"
                    height="250"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block border-0"
                  />
                ) : (
                  <div className="h-52 bg-cream-100 flex flex-col items-center justify-center text-gray-400 p-6 text-center">
                    <MapPin className="w-8 h-8 mb-3 text-navy-200" />
                    <p className="text-sm font-medium text-navy-400">Google Maps</p>
                    <p className="text-xs mt-1 text-gray-400">Map will appear here once the Google Maps embed URL is configured in <code className="bg-gray-100 px-1 rounded">schoolInfo.js</code></p>
                  </div>
                )}
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 md:p-8">
                <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-2">Send a Message</p>
                <h2 className="text-2xl font-serif font-bold text-navy-900 mb-1">Contact Form</h2>
                <p className="text-gray-500 text-sm mb-6">Fill in the form below and we will respond as soon as possible.</p>
                <ContactForm />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
