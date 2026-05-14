import { Link } from "react-router-dom";
import { useReveal, useCounter } from "../hooks";

export default function Home() {
  const [c1, r1] = useCounter(12500);
  const [c2, r2] = useCounter(340);
  const [c3, r3] = useCounter(890);

  const introRef = useReveal();
  const statsRef = useReveal();
  const ctaRef = useReveal();

  const stats = [
    {
      ref: r1,
      count: c1,
      icon: "fa-graduation-cap",
      label: "Children Educated",
      color: "from-sky-500 to-sky-700",
    },
    {
      ref: r2,
      count: c2,
      icon: "fa-users",
      label: "Active Volunteers",
      color: "from-amber-400 to-amber-600",
    },
    {
      ref: r3,
      count: c3,
      icon: "fa-award",
      label: "Scholarships Given",
      color: "from-emerald-500 to-emerald-700",
    },
  ];

  return (
    <div className="page-transition overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700">

  {/* Background Glow Effects */}
  <div className="absolute inset-0">

    {/* Gold Glow */}
    <div className="absolute top-20 left-10 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl animate-pulse"></div>

    {/* Cyan Glow */}
    <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>

    {/* Extra Decorative Glow */}
    <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

  </div>

  {/* Main Container */}
  <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-28 grid lg:grid-cols-2 gap-20 items-center">

    {/* LEFT CONTENT */}
    <div className="animate-fadeUp">

      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-white mb-8 shadow-lg">
        
        <i className="fa-solid fa-heart text-gold-400"></i>

        <span className="text-sm font-medium tracking-wide">
          Making Education Accessible Since 2015
        </span>

      </div>

      {/* Heading */}
      <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] text-white mb-8">
        
        Empowering Every Child Through{" "}

        <span className="text-gold-400">
          Education
        </span>

      </h1>

      {/* Description */}
      <p className="text-lg md:text-xl text-ocean-100 leading-relaxed max-w-2xl mb-10">
        We provide free education, digital literacy, mentorship,
        and scholarships to underprivileged children —
        helping them build brighter futures filled with hope,
        opportunity, and confidence.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-wrap gap-5">

        <Link
          to="/donate"
          className="group px-8 py-4 rounded-2xl bg-gold-400 hover:bg-gold-500 text-ocean-900 font-semibold shadow-2xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-3"
        >
          <i className="fa-solid fa-hand-holding-heart group-hover:scale-110 transition-transform"></i>

          Sponsor a Child
        </Link>

        <Link
          to="/volunteer"
          className="group px-8 py-4 rounded-2xl border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 flex items-center gap-3"
        >
          <i className="fa-solid fa-users group-hover:scale-110 transition-transform"></i>

          Become a Volunteer
        </Link>

      </div>

      {/* Small Stats */}
      <div className="flex flex-wrap gap-8 mt-12">

        <div>
          <h3 className="text-3xl font-black text-white">
            12,500+
          </h3>

          <p className="text-ocean-200 text-sm">
            Children Educated
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-black text-white">
            340+
          </h3>

          <p className="text-ocean-200 text-sm">
            Active Volunteers
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-black text-white">
            890+
          </h3>

          <p className="text-ocean-200 text-sm">
            Scholarships
          </p>
        </div>

      </div>

    </div>

    {/* RIGHT IMAGE SECTION */}
    <div className="hidden lg:block relative animate-fadeIn">

      {/* Glow Behind Image */}
      <div className="absolute -inset-6 bg-gradient-to-br from-gold-400/20 via-cyan-400/10 to-ocean-400/20 rounded-[2.5rem] blur-3xl"></div>

      {/* Main Image */}
      <img
        src="https://picsum.photos/seed/bff-hero/700/600"
        alt="Children studying together"
        className="relative rounded-[2.5rem] shadow-2xl border border-white/10 object-cover"
      />

      {/* Floating Card */}
      <div className="absolute -bottom-8 -left-8 bg-white rounded-3xl shadow-2xl p-6 flex items-center gap-5 border border-gray-100 backdrop-blur-md">

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-xl">
          
          <i className="fa-solid fa-graduation-cap text-ocean-900 text-2xl"></i>

        </div>

        {/* Content */}
        <div>

          <h3 className="text-3xl font-black text-ocean-900">
            12,500+
          </h3>

          <p className="text-gray-500 font-medium">
            Children Educated
          </p>

        </div>

      </div>

    </div>

  </div>
</section>

      {/* INTRO SECTION */}
      <section className="py-24 bg-white">
        <div
          ref={introRef}
          className="reveal max-w-7xl mx-auto px-6 lg:px-8"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* IMAGE */}
            <div className="relative">
              <img
                src="https://picsum.photos/seed/bff-intro/650/500"
                alt="Classroom"
                className="rounded-3xl shadow-2xl object-cover"
              />

              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold-400/20 rounded-3xl"></div>

              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-400/20 rounded-3xl"></div>
            </div>

            {/* CONTENT */}
            <div>
              <span className="text-gold-600 font-semibold uppercase tracking-widest text-sm">
                Who We Are
              </span>

              <h2 className="font-display text-4xl md:text-5xl font-bold text-ocean-900 mt-3 mb-6 leading-tight">
                Building Bridges to a Brighter Tomorrow
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                Bright Future Foundation is a non-profit organization
                dedicated to transforming the lives of underprivileged
                children through the power of education.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                From free evening classes to digital literacy labs, we create
                safe, nurturing spaces where children can learn, grow, and
                dream big.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-ocean-800 hover:bg-ocean-700 text-white font-semibold transition-all duration-300 hover:-translate-y-1"
              >
                Learn More
                <i className="fa-solid fa-arrow-right text-sm"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-24 bg-gradient-to-b from-[#f8f6f1] to-[#ffffff] relative overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
        </div>

        <div
          ref={statsRef}
          className="relative reveal max-w-7xl mx-auto px-6 lg:px-8"
        >
          {/* Heading */}
          <div className="text-center mb-16">
            <span className="text-gold-600 font-semibold uppercase tracking-widest text-sm">
              Our Impact
            </span>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-ocean-900 mt-3">
              Numbers That Tell Our Story
            </h2>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((s, i) => (
              <div
                key={i}
                ref={s.ref}
                className="group bg-white rounded-3xl p-10 text-center shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100"
              >
                {/* Icon */}
                <div
                  className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}
                >
                  <i
                    className={`fa-solid ${s.icon} text-white text-3xl`}
                  ></i>
                </div>

                {/* Number */}
                <h3 className="font-display text-5xl font-black text-ocean-900 mb-3">
                  {s.count.toLocaleString()}+
                </h3>

                {/* Label */}
                <p className="text-gray-500 text-lg font-medium">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        ref={ctaRef}
        className="reveal py-24 bg-white"
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ocean-800 via-ocean-700 to-ocean-900 p-12 md:p-16 text-center shadow-2xl">
            
            {/* Glow */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl"></div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-5">
              Ready to Make a Difference?
            </h2>

            <p className="text-ocean-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              Join our community of changemakers. Whether you volunteer,
              donate, or spread the word — every action counts.
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <Link
                to="/donate"
                className="px-8 py-4 rounded-xl bg-gold-400 hover:bg-gold-500 text-ocean-900 font-semibold shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <i className="fa-solid fa-donate mr-2"></i>
                Donate Now
              </Link>

              <Link
                to="/volunteer"
                className="px-8 py-4 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <i className="fa-solid fa-handshake-angle mr-2"></i>
                Volunteer Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}