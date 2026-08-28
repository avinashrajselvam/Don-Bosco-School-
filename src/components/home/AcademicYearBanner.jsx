import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AcademicYearBanner() {
  const ref = useScrollReveal();

  return (
    <section className="section-py relative overflow-hidden bg-navy-900" aria-labelledby="academic-year-heading">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-navy-800 rounded-full translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden="true" />
      <div className="absolute bottom-0 left-10 w-32 h-32 bg-gold-500 rounded-full opacity-10" aria-hidden="true" />
      <div className="absolute top-10 left-1/4 w-2 h-2 bg-gold-400 rounded-full opacity-60" aria-hidden="true" />
      <div className="absolute bottom-10 right-1/3 w-3 h-3 bg-gold-400 rounded-full opacity-40" aria-hidden="true" />

      <div className="container-max relative z-10">
        <div ref={ref} className="reveal text-center max-w-3xl mx-auto">
          {/* Icon */}
          <div className="w-16 h-16 bg-gold-500/20 border border-gold-500/40 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-8 h-8 text-gold-400" aria-hidden="true" />
          </div>

          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Now Open</p>

          <h2 id="academic-year-heading" className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Academic Year<br />
            <span className="text-gold-400">2026–2027</span>
          </h2>

          <p className="text-navy-200 text-lg leading-relaxed mb-10">
            Admissions and preparations for the academic year 2026–2027 are underway. We invite parents and students to begin their journey with Don Bosco School, Itchiputhur.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="btn-gold text-base px-8 py-3.5">
              Learn More About Admissions
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="btn-outline-white text-base px-8 py-3.5">
              Contact School
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
