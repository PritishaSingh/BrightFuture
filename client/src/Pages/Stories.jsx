import { useState } from 'react';
import { useReveal } from '../hooks';

export default function Stories() {
  const storiesRef = useReveal();
  const galleryRef = useReveal();
  const [lightbox, setLightbox] = useState(null);

  const testimonials = [
    { name:'Priya Patel', role:'Software Engineer at Infosys', img:'bff-priya', quote:'Bright Future Foundation gave me a scholarship when I was 10, and today I write code for a living. Education didn\'t just change my life — it changed my family\'s future.', before:'Daughter of a daily wage laborer', after:'Full scholarship, employed at top tech firm' },
    { name:'Rahul Kumar', role:'Medical Student, AIIMS', img:'bff-rahul', quote:'Without the evening classes at BFF, I would have been working at a construction site. The teachers didn\'t just teach me subjects — they taught me to believe in myself.', before:'Working part-time at age 12', after:'National merit scholar, pursuing medicine' },
    { name:'Sneha Reddy', role:'Digital Marketing Manager', img:'bff-sneha', quote:'The Digital Literacy Lab opened a whole new world for me. I learned to use a computer for the first time at BFF. Now, the internet is my career.', before:'Never used a computer before age 14', after:'Successful career in digital marketing' },
  ];

  const galleryImages = [
    { src:'bff-gal1', caption:'First day at the Learning Center' }, { src:'bff-gal2', caption:'Annual graduation ceremony' },
    { src:'bff-gal3', caption:'Digital Literacy Lab in action' }, { src:'bff-gal4', caption:'Volunteers teaching outdoor class' },
    { src:'bff-gal5', caption:'Scholarship recipients 2024' }, { src:'bff-gal6', caption:'Community celebration day' },
  ];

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
      
      <i className="fa-solid fa-star"></i>

      Success Stories

    </span>

    {/* Heading */}
    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white mt-2 mb-6 leading-tight">
      Dreams Turned{" "}
      <span className="text-gold-400">
        Reality
      </span>
    </h1>

    {/* Description */}
    <p className="text-ocean-100 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
      Discover inspiring journeys of children whose lives have been transformed
      through education, mentorship, and community support.
    </p>

  </div>
</section>

      <section ref={storiesRef} className="reveal py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {testimonials.map((t,i) => (
            <div key={i} className={`grid md:grid-cols-5 gap-8 items-start ${i % 2 === 1 ? 'md:direction-rtl' : ''}`}>
              <div className={`md:col-span-2 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="relative">
                  <img src={`https://picsum.photos/seed/${t.img}/400/450.jpg`} alt={t.name} className="rounded-2xl shadow-lg w-full object-cover" />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg">
                    <p className="font-bold text-ocean-800">{t.name}</p>
                    <p className="text-gold-600 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
              <div className={`md:col-span-3 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <i className="fas fa-quote-left text-ocean-200 text-4xl mb-4 block"></i>
                <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                    <p className="text-red-600 font-semibold text-sm uppercase tracking-wider mb-2"><i className="fas fa-arrow-down mr-1"></i> Before</p>
                    <p className="text-gray-600 text-sm">{t.before}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                    <p className="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-2"><i className="fas fa-arrow-up mr-1"></i> After</p>
                    <p className="text-gray-600 text-sm">{t.after}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section ref={galleryRef} className="reveal py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ocean-800 mt-2">Moments That Matter</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img,i) => (
              <button key={i} onClick={() => setLightbox(i)} className="gallery-item relative group rounded-2xl overflow-hidden shadow-md cursor-pointer">
                <img src={`https://picsum.photos/seed/${img.src}/400/300.jpg`} alt={img.caption} className="w-full h-48 md:h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium">{img.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <button onClick={() => setLightbox(null)} className="absolute -top-12 right-0 text-white text-2xl hover:text-gold-400 transition-colors"><i className="fas fa-times"></i></button>
            <img src={`https://picsum.photos/seed/${galleryImages[lightbox].src}/800/600.jpg`} alt={galleryImages[lightbox].caption} className="rounded-2xl shadow-2xl w-full" />
            <div className="flex justify-center gap-4 mt-4">
              <button onClick={() => setLightbox((lightbox - 1 + galleryImages.length) % galleryImages.length)} className="w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/30 transition flex items-center justify-center"><i className="fas fa-chevron-left"></i></button>
              <button onClick={() => setLightbox((lightbox + 1) % galleryImages.length)} className="w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/30 transition flex items-center justify-center"><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}