import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whyChooseUs } from '../../data/highlights';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import schoolBuilding from '../../assets/images/school-building.jpg';

export default function WhyChooseUs() {
  const ref = useScrollReveal();

  return (
    <section className="section-py bg-white" aria-labelledby="why-choose-heading">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Content */}
          <div>
            <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Strengths</p>
            <h2 id="why-choose-heading" className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-2 leading-tight">
              Why Choose<br />Don Bosco School?
            </h2>
            <div className="flex items-center gap-2 mb-6">
              <span className="block w-10 h-1 bg-gold-500 rounded-full" />
              <span className="block w-4 h-1 bg-gold-300 rounded-full" />
            </div>
            <p className="text-gray-600 leading-relaxed mb-8">
              Don Bosco School, Itchiputhur provides a nurturing educational environment where students receive individual attention and encouragement to succeed.
            </p>

            <ul className="space-y-4 mb-10">
              {whyChooseUs.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-gray-700 font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <Link to="/about" className="btn-primary">
              Learn More About Us
            </Link>
          </div>

          {/* Image */}
          <div ref={ref} className="reveal">
            <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src={schoolBuilding}
                alt="Don Bosco School campus and building"
                className="w-full h-80 md:h-[26rem] object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
              {/* Overlay text */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-serif font-bold text-xl drop-shadow-lg">Don Bosco School</p>
                <p className="text-gold-300 text-sm">Itchiputhur, Tamil Nadu</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
