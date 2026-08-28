import { useScrollReveal } from '../../hooks/useScrollReveal';
import schoolBuilding from '../../assets/images/school-building.jpg';

export default function WelcomeSection() {
  const ref = useScrollReveal();

  return (
    <section className="section-py bg-white" aria-labelledby="welcome-heading">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Image column */}
          <div ref={ref} className="reveal order-2 lg:order-1">
            <div className="relative">
              <img
                src={schoolBuilding}
                alt="Don Bosco School, Itchiputhur — school building and campus"
                className="w-full rounded-2xl shadow-card-hover object-cover"
                loading="lazy"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-4 md:-right-6 bg-navy-900 text-white rounded-2xl px-6 py-4 shadow-xl">
                <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-1">Academic Year</p>
                <p className="text-white font-bold text-lg font-serif">2026–2027</p>
                <p className="text-navy-300 text-xs">Admissions Open</p>
              </div>
              {/* Decorative gold border element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-gold-500 rounded-2xl opacity-40 pointer-events-none" aria-hidden="true" />
            </div>
          </div>

          {/* Content column */}
          <div className="order-1 lg:order-2">
            <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3">Welcome</p>
            <h2 id="welcome-heading" className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-2 leading-tight">
              Welcome to<br />Don Bosco School
            </h2>
            <div className="flex items-center gap-2 mb-6">
              <span className="block w-10 h-1 bg-gold-500 rounded-full" />
              <span className="block w-4 h-1 bg-gold-300 rounded-full" />
            </div>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Don Bosco School, Itchiputhur is dedicated to providing quality education in a nurturing and disciplined environment. Our school is committed to helping every student grow academically, personally and socially.
              </p>
              <p>
                We believe that education is more than academic achievement. It is about building character, instilling values and preparing students to face life's challenges with confidence and integrity.
              </p>
              <p>
                Our dedicated faculty, supportive learning environment and well-rounded approach to education ensure that each student receives the attention, guidance and encouragement they deserve.
              </p>
            </div>

            {/* Pillars */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: 'Academic Excellence', icon: '📚' },
                { label: 'Character Building',  icon: '🌟' },
                { label: 'Discipline & Values', icon: '🎯' },
                { label: 'Student Support',     icon: '🤝' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3 bg-cream-50 rounded-xl p-3 border border-cream-200">
                  <span className="text-xl" aria-hidden="true">{item.icon}</span>
                  <span className="text-sm font-medium text-navy-800">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
