import { useState } from 'react';
import { useReveal } from '../hooks';
import { useToast } from '../context/ToastContext';
import { submitVolunteer } from '../api';

export default function Volunteer() {
  const addToast = useToast();
  const formRef = useReveal();
  const [form, setForm] = useState({ name:'', email:'', phone:'', skills:'' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    if (!form.skills.trim()) errs.skills = 'Skills are required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    
    setSubmitting(true);
    try {
      await submitVolunteer(form);
      setSubmitted(true);
      setForm({ name:'', email:'', phone:'', skills:'' });
      addToast('Thank you for registering as a volunteer!');
    } catch (err) {
      addToast('Failed to submit. Please try again.', 'error');
    }
    setSubmitting(false);
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const n = {...prev}; delete n[field]; return n; });
  };

  return (
    <div className="page-transition pt-20 md:pt-24">
   <section className="relative overflow-hidden py-24 md:py-32 bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700">

  {/* Background Glow Effects */}
  <div className="absolute inset-0">

    <div className="absolute top-10 left-10 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl animate-pulse"></div>

    <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>

  </div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

    {/* Badge */}
    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-white text-sm font-semibold tracking-widest uppercase mb-6">
      
      <i className="fa-solid fa-hands-helping"></i>

      Volunteer

    </span>

    {/* Heading */}
    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white mt-2 mb-6 leading-tight">
      Join Our{" "}
      <span className="text-gold-400">
        Team
      </span>
    </h1>

    {/* Description */}
    <p className="text-ocean-100 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
      Become a part of our mission to empower children through education,
      mentorship, and community support. Your time and skills can create
      lasting change.
    </p>

  </div>
</section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ocean-800 mt-2 mb-6">Your Skills Can Shape Futures</h2>
            <p className="text-gray-600 leading-relaxed mb-8">Volunteers are the backbone of Bright Future Foundation. Whether you're a teacher, a tech professional, or simply someone who cares — there's a place for you here.</p>
            <div className="space-y-5">
              {[
                { icon:'fa-chalkboard-teacher', title:'Teach & Mentor', desc:'Lead classes, tutor students, or mentor scholarship recipients.' },
                { icon:'fa-laptop-code', title:'Digital Skills', desc:'Help run our Digital Literacy Labs and teach coding basics.' },
                { icon:'fa-paint-brush', title:'Creative Workshops', desc:'Conduct art, music, or creative writing workshops.' },
                { icon:'fa-bullhorn', title:'Community Outreach', desc:'Help us spread the word and reach more children in need.' },
              ].map((item,i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-sand transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-ocean-50 flex items-center justify-center flex-shrink-0">
                    <i className={`fas ${item.icon} text-ocean-600`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-ocean-800">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div ref={formRef} className="reveal">
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center">
                <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-check text-emerald-600 text-3xl"></i>
                </div>
                <h3 className="font-display text-2xl font-bold text-ocean-800 mb-3">Thank You!</h3>
                <p className="text-gray-600 mb-6">Your volunteer application has been saved to our database. Our team will contact you within 48 hours.</p>
                <button onClick={() => setSubmitted(false)} className="btn-primary px-6 py-3 rounded-xl font-semibold">Submit Another Registration</button>
              </div>
            ) : (
              <div className="bg-sand rounded-2xl p-8 md:p-10 border border-ocean-100/30 shadow-sm">
                <h3 className="font-display text-2xl font-bold text-ocean-800 mb-2">Volunteer Registration</h3>
                <p className="text-gray-500 mb-8">Fill out the form below and we'll get in touch.</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-ocean-800 mb-2">Full Name</label>
                    <input type="text" value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder="Enter your full name" className={`input-field w-full px-4 py-3 rounded-xl bg-white ${errors.name ? 'border-red-400' : ''}`} />
                    {errors.name && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ocean-800 mb-2">Email Address</label>
                    <input type="email" value={form.email} onChange={e => handleChange('email', e.target.value)} placeholder="you@example.com" className={`input-field w-full px-4 py-3 rounded-xl bg-white ${errors.email ? 'border-red-400' : ''}`} />
                    {errors.email && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ocean-800 mb-2">Phone Number</label>
                    <input type="tel" value={form.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="+91 98765 43210" className={`input-field w-full px-4 py-3 rounded-xl bg-white ${errors.phone ? 'border-red-400' : ''}`} />
                    {errors.phone && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ocean-800 mb-2">Skills & Interests</label>
                    <textarea value={form.skills} onChange={e => handleChange('skills', e.target.value)} rows="4" placeholder="Tell us about your skills..." className={`input-field w-full px-4 py-3 rounded-xl bg-white resize-none ${errors.skills ? 'border-red-400' : ''}`}></textarea>
                    {errors.skills && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.skills}</p>}
                  </div>
                  <button type="submit" disabled={submitting} className="btn-primary w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 disabled:opacity-60">
                    {submitting ? <><i className="fas fa-spinner fa-spin"></i> Submitting...</> : <><i className="fas fa-paper-plane"></i> Register as Volunteer</>}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}