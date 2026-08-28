import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import schoolBuilding from '../../assets/images/school-building.jpg';

export default function Hero() {
  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden" aria-label="Hero section">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={schoolBuilding}
          alt="Don Bosco School building, Itchiputhur, Tamil Nadu"
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-950/60 to-navy-950/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max text-center text-white px-4">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
          Tamil Nadu State Board School
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 leading-tight drop-shadow-lg">
          Don Bosco School
        </h1>

        <p className="text-gold-300 text-lg md:text-xl font-medium mb-4 tracking-wide">
          Itchiputhur, Tamil Nadu
        </p>

        <p className="text-white/85 text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          A place where knowledge, character and discipline grow together.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/about" className="btn-outline-white text-base px-7 py-3.5">
            Explore Our School
          </Link>
          <Link to="/admissions" className="btn-gold text-base px-7 py-3.5">
            Admissions 2026–2027
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Scroll hint */}
        <button
          onClick={scrollDown}
          aria-label="Scroll down"
          className="mt-16 flex flex-col items-center gap-2 mx-auto text-white/50 hover:text-white/80 transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Discover</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
