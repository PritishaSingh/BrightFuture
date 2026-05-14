import { useState } from 'react';
import { useReveal } from '../hooks';

export default function Programs() {
  const programsRef = useReveal();
  const [expanded, setExpanded] = useState(null);
  
  const programs = [
    { title:'Free Evening Classes', img:'bff-classes', icon:'fa-chalkboard-teacher', color:'from-ocean-500 to-ocean-700',
      desc:'Our flagship program provides free evening classes for children from low-income families. Covering core subjects like Mathematics, Science, and Languages, our qualified teachers ensure that no child falls behind.',
      features:['Qualified volunteer teachers','Small class sizes (1:15 ratio)','Free textbooks & supplies','Daily nutrition support'] },
    { title:'Digital Literacy Lab', img:'bff-digital', icon:'fa-laptop-code', color:'from-gold-400 to-gold-600',
      desc:'Our Digital Literacy Labs introduce children to computers, the internet, and basic coding. We believe technology can be a great equalizer, bridging the gap between privileged and underprivileged communities.',
      features:['Computer fundamentals','Internet safety & research','Introduction to coding','Creative digital projects'] },
    { title:'Scholarship Program', img:'bff-scholar', icon:'fa-graduation-cap', color:'from-emerald-500 to-emerald-700',
      desc:'Our Scholarship Program identifies talented students from disadvantaged backgrounds and provides them with financial support to continue their education. Financial constraints never come between a child and their dreams.',
      features:['Full & partial scholarships','College tuition support','Mentorship from professionals','Career guidance counseling'] },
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
      
      <i className="fa-solid fa-seedling"></i>

      Our Programs

    </span>

    {/* Heading */}
    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white mt-2 mb-6 leading-tight">
      How We Create{" "}
      <span className="text-gold-400">
        Impact
      </span>
    </h1>

    {/* Description */}
    <p className="text-ocean-100 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
      Through education, mentorship, digital literacy, and community support,
      we empower children to build brighter futures and stronger communities.
    </p>

  </div>
</section>

      <section ref={programsRef} className="reveal py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {programs.map((p,i) => (
            <div key={i} className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'md:direction-rtl' : ''}`}>
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <img src={`https://picsum.photos/seed/${p.img}/600/400.jpg`} alt={p.title} className="rounded-2xl shadow-lg w-full object-cover" />
              </div>
              <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <i className={`fas ${p.icon} text-white text-xl`}></i>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-ocean-800 mb-4">{p.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{p.desc}</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {p.features.map((f,fi) => (
                    <div key={fi} className="flex items-center gap-2 text-sm text-gray-600">
                      <i className="fas fa-check-circle text-emerald-500 text-xs"></i>{f}
                    </div>
                  ))}
                </div>
                <button onClick={() => setExpanded(expanded === i ? null : i)} className="btn-primary px-6 py-3 rounded-xl font-semibold inline-flex items-center gap-2">
                  {expanded === i ? 'Show Less' : 'Learn More'} <i className={`fas fa-arrow-${expanded === i ? 'up' : 'right'} text-sm`}></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}