import { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { submitContact } from '../api';

export default function Contact() {
  const addToast = useToast();
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSending(true);
    try {
      await submitContact(form);
      addToast('Message sent successfully!');
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch (err) {
      addToast('Failed to send message.', 'error');
    }
    setSending(false);
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const n = {...prev}; delete n[field]; return n; });
  };

  return (
    <div className="page-transition pt-20 md:pt-24">
      <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700">
  
  {/* Background Glow Effects */}
  <div className="absolute inset-0">
    
    <div className="absolute top-10 left-10 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl animate-pulse"></div>

    <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>

  </div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    
    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-white text-sm font-medium mb-6">
      <i className="fa-solid fa-envelope"></i>
      Contact Us
    </span>

    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
      Get in Touch
    </h1>

    <p className="text-ocean-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
      We'd love to hear from you. Reach out for partnerships, volunteering,
      donations, or any questions about our mission.
    </p>

  </div>
</section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-display text-3xl font-bold text-ocean-800 mb-4">Let's Connect</h2>
            {[
              { icon:'fa-map-marker-alt', color:'bg-ocean-50 text-ocean-600', title:'Visit Us', lines:['42 Hope Lane, Koramangala','Bangalore 560034, India'] },
              { icon:'fa-phone', color:'bg-gold-50 text-gold-600', title:'Call Us', lines:['+91 80 4567 8900','+91 80 4567 8901'] },
              { icon:'fa-envelope', color:'bg-emerald-50 text-emerald-600', title:'Email Us', lines:['hello@brightfuture.org','support@brightfuture.org'] },
            ].map((item,i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-sand transition-colors">
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div>
                  <h4 className="font-semibold text-ocean-800">{item.title}</h4>
                  {item.lines.map((l,li) => <p key={li} className="text-gray-500 text-sm">{l}</p>)}
                </div>
              </div>
            ))}
            <div className="pt-4">
              <p className="font-semibold text-ocean-800 mb-3">Follow Us</p>
              <div className="flex gap-3">
                {[{i:'fa-facebook-f',c:'bg-blue-600 hover:bg-blue-700'}, {i:'fa-twitter',c:'bg-sky-500 hover:bg-sky-600'}, {i:'fa-instagram',c:'bg-pink-600 hover:bg-pink-700'}, {i:'fa-linkedin-in',c:'bg-blue-700 hover:bg-blue-800'}].map((s,idx) => (
                  <a key={idx} href="#" className={`w-10 h-10 rounded-xl ${s.c} flex items-center justify-center text-white text-sm transition-colors`}>
                    <i className={`fab ${s.i}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-sand rounded-2xl p-8 md:p-10 border border-ocean-100/30 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-ocean-800 mb-2">Send Us a Message</h3>
              <p className="text-gray-500 mb-8">Fill out the form and we'll respond within 24 hours.</p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-ocean-800 mb-2">Your Name</label>
                    <input type="text" value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder="John Doe" className={`input-field w-full px-4 py-3 rounded-xl bg-white ${errors.name ? 'border-red-400' : ''}`} />
                    {errors.name && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ocean-800 mb-2">Email</label>
                    <input type="email" value={form.email} onChange={e => handleChange('email', e.target.value)} placeholder="john@example.com" className={`input-field w-full px-4 py-3 rounded-xl bg-white ${errors.email ? 'border-red-400' : ''}`} />
                    {errors.email && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ocean-800 mb-2">Subject</label>
                  <input type="text" value={form.subject} onChange={e => handleChange('subject', e.target.value)} placeholder="How can we help?" className={`input-field w-full px-4 py-3 rounded-xl bg-white ${errors.subject ? 'border-red-400' : ''}`} />
                  {errors.subject && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.subject}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ocean-800 mb-2">Message</label>
                  <textarea value={form.message} onChange={e => handleChange('message', e.target.value)} rows="5" placeholder="Tell us more..." className={`input-field w-full px-4 py-3 rounded-xl bg-white resize-none ${errors.message ? 'border-red-400' : ''}`}></textarea>
                  {errors.message && <p className="text-red-500 text-sm mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.message}</p>}
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 disabled:opacity-60">
                  {sending ? <><i className="fas fa-spinner fa-spin"></i> Sending...</> : <><i className="fas fa-paper-plane"></i> Send Message</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}