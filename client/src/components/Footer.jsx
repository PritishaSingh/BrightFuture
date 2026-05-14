import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-900 text-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <i className="fas fa-sun text-blue text-lg"></i>
              </div>
              <div>
                <span className="font-display font-bold text-lg">Bright Future</span>
                <span className="block text-[10px] tracking-widest uppercase text-ocean-300">Foundation</span>
              </div>
            </div>
            <p className="text-ocean-300 text-sm leading-relaxed">Empowering underprivileged children through free education and digital learning access since 2015.</p>
            <div className="flex gap-3 mt-5">
              {[{i:'fa-facebook-f',c:'bg-blue-600'}, {i:'fa-twitter',c:'bg-sky-500'}, {i:'fa-instagram',c:'bg-pink-600'}, {i:'fa-linkedin-in',c:'bg-blue-700'}].map((s,idx) => (
                <a key={idx} href="#" className={`w-9 h-9 rounded-lg ${s.c} flex items-center justify-center text-white text-sm hover:scale-110 transition-transform`}>
                  <i className={`fab ${s.i}`}></i>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gold-400 mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="space-y-2.5">
              {[['/about','About Us'],['/programs','Our Programs'],['/stories','Success Stories'],['/volunteer','Volunteer'],['/donate','Donate'],['/contact','Contact Us']].map(([k,l]) => (
                <Link key={k} to={k} className="block text-ocean-300 hover:text-black text-sm transition-colors">{l}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gold-400 mb-4 text-sm uppercase tracking-wider">Programs</h4>
            <div className="space-y-2.5">
              {['Free Evening Classes','Digital Literacy Lab','Scholarship Program','Mentorship Network','Nutrition Support'].map(p => (
                <span key={p} className="block text-ocean-300 text-sm">{p}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gold-400 mb-4 text-sm uppercase tracking-wider" color='black'>Contact</h4>
            <div className="space-y-3 text-sm text-ocean-300">
              <p className="flex items-start gap-3"><i className="fas fa-map-marker-alt text-gold-500 mt-1"></i>42 Hope Lane, Koramangala, Bangalore 560034</p>
              <p className="flex items-center gap-3"><i className="fas fa-phone text-gold-500"></i>+91 80 4567 8900</p>
              <p className="flex items-center gap-3"><i className="fas fa-envelope text-gold-500"></i>hello@brightfuture.org</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-ocean-700/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ocean-400">
          <p>&copy; 2025 Bright Future Foundation. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}