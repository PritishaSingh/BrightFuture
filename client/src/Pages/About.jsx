import { useReveal, useCounter } from '../hooks';

export default function About() {
  const mvRef = useReveal();
  const founderRef = useReveal();
  const impactRef = useReveal();

  const [c1, r1] = useCounter(12500);
  const [c2, r2] = useCounter(45);
  const [c3, r3] = useCounter(890);
  const [c4, r4] = useCounter(15);

  const missionVision = [
    {
      title: 'Our Mission',
      icon: 'fa-bullseye',
      color: 'from-blue-500 to-blue-700',
      text: 'To empower underprivileged children through free quality education, mentorship, and digital learning opportunities.'
    },
    {
      title: 'Our Vision',
      icon: 'fa-eye',
      color: 'from-gold-400 to-orange-500',
      text: 'A world where every child has equal access to education and opportunities regardless of background.'
    }
  ];

  const impactStats = [
    {
      ref: r1,
      count: c1,
      label: 'Children Educated',
      icon: 'fa-child-reaching',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      ref: r2,
      count: c2,
      label: 'Learning Centers',
      icon: 'fa-school',
      color: 'bg-yellow-100 text-gold-600'
    },
    {
      ref: r3,
      count: c3,
      label: 'Scholarships',
      icon: 'fa-award',
      color: 'bg-green-100 text-green-600'
    },
    {
      ref: r4,
      count: c4,
      label: 'Years of Service',
      icon: 'fa-calendar-days',
      color: 'bg-pink-100 text-pink-600'
    }
  ];

  return (
    <div className="pt-20 md:pt-24 overflow-hidden">

      {/* HERO SECTION */}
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
      
      <i className="fa-solid fa-book-open"></i>

      About Bright Future Foundation

    </span>

    {/* Heading */}
    <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
      Changing Lives Through <br />
      <span className="text-gold-400">
        Education & Hope
      </span>
    </h1>

    {/* Description */}
    <p className="text-ocean-100 mt-8 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
      We believe every child deserves access to quality education,
      mentorship, and the opportunity to build a brighter future.
    </p>

  </div>
</section>

      {/* MISSION & VISION */}
      <section
        ref={mvRef}
        className="py-20 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-blue-900">
              What Drives Us
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Our mission and vision guide every initiative we create for children and communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {missionVision.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 md:p-10 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <i className={`fa-solid ${item.icon} text-white text-2xl`}></i>
                </div>

                <h3 className="text-3xl font-bold text-blue-900 mb-5">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed">
                  {item.text}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section
        ref={founderRef}
        className="py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="relative">
            <img
              src="https://picsum.photos/seed/founder/700/700"
              alt="Founder"
              className="rounded-3xl shadow-2xl w-full object-cover"
            />

            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl px-6 py-5 shadow-xl">
              <h4 className="text-blue-900 font-bold text-lg">
                Ananya Sharma
              </h4>

              <p className="text-gold-600 text-sm font-medium">
                Founder & Director
              </p>
            </div>
          </div>

          {/* Content */}
          <div>

            <span className="text-gold-600 uppercase font-semibold tracking-widest text-sm">
              Founder’s Journey
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mt-4 leading-tight">
              From One Classroom to Thousands of Dreams
            </h2>

            <p className="text-gray-600 mt-6 text-lg leading-relaxed">
              In 2015, Ananya Sharma left her corporate career with one vision:
              no child should be denied education because of poverty.
            </p>

            <p className="text-gray-600 mt-4 text-lg leading-relaxed">
              What started with just 12 students in a small classroom has now
              transformed into a movement impacting over 12,500 children across
              multiple cities.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">

              <div className="bg-white shadow-md rounded-2xl px-5 py-4">
                <h3 className="text-2xl font-bold text-blue-900">
                  12,500+
                </h3>
                <p className="text-gray-500 text-sm">
                  Students Helped
                </p>
              </div>

              <div className="bg-white shadow-md rounded-2xl px-5 py-4">
                <h3 className="text-2xl font-bold text-blue-900">
                  5 Cities
                </h3>
                <p className="text-gray-500 text-sm">
                  Active Programs
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* IMPACT SECTION */}
      <section
        ref={impactRef}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900">
              Our Impact
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Every number represents a child empowered with hope, learning, and opportunity.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {impactStats.map((stat, i) => (
              <div
                key={i}
                ref={stat.ref}
                className="bg-gray-50 rounded-3xl p-8 text-center shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >

                <div
                  className={`w-16 h-16 rounded-2xl ${stat.color} flex items-center justify-center mx-auto mb-5`}
                >
                  <i className={`fa-solid ${stat.icon} text-2xl`}></i>
                </div>

                <h3 className="text-4xl font-bold text-blue-900">
                  {stat.count.toLocaleString()}+
                </h3>

                <p className="text-gray-500 mt-3">
                  {stat.label}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}