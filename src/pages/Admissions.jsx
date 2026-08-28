import { useEffect, useState } from 'react';
import { CheckCircle2, FileText, ClipboardList, MessageSquare, BadgeCheck, ArrowRight } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { useScrollReveal } from '../hooks/useScrollReveal';
import schoolInfo from '../data/schoolInfo';
import schoolBuilding from '../assets/images/school-building.jpg';

const steps = [
  { step: '01', icon: MessageSquare, title: 'Enquiry',               desc: 'Contact the school office or fill the enquiry form to express your interest and get information about the admission process.' },
  { step: '02', icon: FileText,      title: 'Application',            desc: 'Obtain and complete the school admission application form with all required details.' },
  { step: '03', icon: ClipboardList, title: 'Document Submission',   desc: 'Submit all required documents to the school office as specified during the enquiry.' },
  { step: '04', icon: MessageSquare, title: 'Review / Interaction',  desc: 'The school will review the application and may conduct an interaction with the student and parent.' },
  { step: '05', icon: BadgeCheck,    title: 'Admission Confirmation', desc: 'Upon successful review, admission will be confirmed and further joining details will be shared.' },
];

const documents = [
  'Birth Certificate',
  'Previous School Records / Report Card',
  'Transfer Certificate (if applicable)',
  'Passport-size Photographs',
  'Parent / Guardian ID Proof',
  'Address Proof',
  'Other documents as required by the school',
];

// ─── Admission Enquiry Form ───────────────────────────────────────────────────
function AdmissionForm() {
  const [form, setForm] = useState({ parentName: '', studentName: '', phone: '', email: '', classApplying: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.parentName.trim())   e.parentName   = 'Parent name is required';
    if (!form.studentName.trim())  e.studentName  = 'Student name is required';
    if (!form.phone.trim())        e.phone        = 'Phone number is required';
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.classApplying)       e.classApplying = 'Please select a class';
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
        <h3 className="text-2xl font-serif font-bold text-navy-900 mb-2">Enquiry Submitted</h3>
        <p className="text-gray-500 max-w-md mx-auto">Thank you for your enquiry. Please contact the school office directly if you need an immediate response.</p>
        <button onClick={() => { setSubmitted(false); setForm({ parentName: '', studentName: '', phone: '', email: '', classApplying: '', message: '' }); }} className="btn-primary mt-6">Submit Another Enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="parentName" className="form-label">Parent / Guardian Name <span className="text-red-500">*</span></label>
          <input id="parentName" name="parentName" type="text" value={form.parentName} onChange={handleChange} className={`form-input ${errors.parentName ? 'border-red-400' : ''}`} placeholder="Your full name" autoComplete="name" />
          {errors.parentName && <p className="text-red-500 text-xs mt-1">{errors.parentName}</p>}
        </div>
        <div>
          <label htmlFor="studentName" className="form-label">Student Name <span className="text-red-500">*</span></label>
          <input id="studentName" name="studentName" type="text" value={form.studentName} onChange={handleChange} className={`form-input ${errors.studentName ? 'border-red-400' : ''}`} placeholder="Student's full name" />
          {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="form-label">Phone Number <span className="text-red-500">*</span></label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={`form-input ${errors.phone ? 'border-red-400' : ''}`} placeholder="+91 XXXXX XXXXX" autoComplete="tel" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="email" className="form-label">Email Address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={`form-input ${errors.email ? 'border-red-400' : ''}`} placeholder="your@email.com" autoComplete="email" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="classApplying" className="form-label">Class Applying For <span className="text-red-500">*</span></label>
        <select id="classApplying" name="classApplying" value={form.classApplying} onChange={handleChange} className={`form-input ${errors.classApplying ? 'border-red-400' : ''}`}>
          <option value="">Select a class</option>
          {schoolInfo.admissions.classes.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.classApplying && <p className="text-red-500 text-xs mt-1">{errors.classApplying}</p>}
      </div>
      <div>
        <label htmlFor="adm-message" className="form-label">Message / Additional Information</label>
        <textarea id="adm-message" name="message" value={form.message} onChange={handleChange} rows={4} className="form-input resize-none" placeholder="Any specific questions or information you'd like to share..." />
      </div>
      <button type="submit" className="btn-gold w-full sm:w-auto justify-center text-base px-8 py-3.5">
        Submit Enquiry <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

export default function Admissions() {
  const ref = useScrollReveal();

  useEffect(() => {
    document.title = 'Admissions 2026–2027 | Don Bosco School, Itchiputhur';
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-900 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={schoolBuilding} alt="" className="w-full h-full object-cover" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 to-navy-900/90" />
        <div className="container-max relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            Admissions Open
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Admissions 2026–2027</h1>
          <p className="text-navy-200 text-xl max-w-2xl mx-auto">
            Begin your child's educational journey with Don Bosco School, Itchiputhur.
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="section-py bg-white">
        <div className="container-max">
          <SectionTitle title="Admission Process" subtitle="How to Apply" align="center" />
          <p className="text-center text-gray-500 text-sm mb-10 max-w-xl mx-auto">
            The following is a general outline of our admission process. Please contact the school directly to confirm the current procedure.
          </p>

          <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className={`reveal reveal-delay-${i + 1} flex flex-col items-center text-center relative`}>
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] right-[-40%] h-0.5 bg-gray-200 z-0" aria-hidden="true" />
                  )}
                  <div className="w-16 h-16 rounded-full bg-navy-900 text-white flex items-center justify-center font-bold text-lg mb-4 relative z-10 shadow-lg">
                    {s.step}
                  </div>
                  <div className="w-10 h-10 bg-gold-50 rounded-xl flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-gold-600" aria-hidden="true" />
                  </div>
                  <h3 className="text-navy-900 font-semibold text-base mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Documents + Form */}
      <section className="section-py bg-cream-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">

            {/* Documents */}
            <div className="lg:col-span-2">
              <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3">Checklist</p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-900 mb-2">Required Documents</h2>
              <div className="flex items-center gap-2 mb-6">
                <span className="block w-10 h-1 bg-gold-500 rounded-full" />
                <span className="block w-4 h-1 bg-gold-300 rounded-full" />
              </div>
              <p className="text-gray-500 text-sm mb-6">Please contact the school to confirm the complete list of required documents.</p>
              <ul className="space-y-3">
                {documents.map(doc => (
                  <li key={doc} className="flex items-start gap-3 bg-white rounded-xl px-4 py-3 shadow-card border border-cream-200">
                    <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-700 text-sm font-medium">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-card p-6 md:p-8">
                <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-2">Get in Touch</p>
                <h2 className="text-2xl font-serif font-bold text-navy-900 mb-1">Admission Enquiry Form</h2>
                <p className="text-gray-500 text-sm mb-6">Fill the form below and our team will get back to you with admission details.</p>
                <AdmissionForm />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
