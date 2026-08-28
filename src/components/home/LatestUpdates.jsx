import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';
import { latestUpdates } from '../../data/highlights';
import SectionTitle from '../ui/SectionTitle';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const categoryColors = {
  Admissions:    'bg-blue-50 text-blue-700 border-blue-200',
  Announcement:  'bg-gold-50 text-gold-700 border-gold-200',
  'Academic Year': 'bg-navy-50 text-navy-700 border-navy-200',
  Events:         'bg-green-50 text-green-700 border-green-200',
};

export default function LatestUpdates() {
  const ref = useScrollReveal();

  return (
    <section className="section-py bg-white" aria-labelledby="updates-heading">
      <div className="container-max">
        <SectionTitle
          id="updates-heading"
          title="Latest Updates"
          subtitle="News & Announcements"
          align="center"
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestUpdates.map((update, i) => (
            <Link
              key={update.id}
              to={update.link}
              className={`reveal reveal-delay-${i + 1} card group hover:-translate-y-1 transition-transform duration-300 flex flex-col no-underline`}
            >
              {/* Category badge */}
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border w-fit mb-4 ${categoryColors[update.category] || 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                <Tag className="w-3 h-3" aria-hidden="true" />
                {update.category}
              </span>

              <h3 className="font-semibold text-navy-900 text-base leading-snug mb-3 group-hover:text-navy-700 transition-colors flex-1">
                {update.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {update.excerpt}
              </p>

              <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-400">{update.date}</span>
                <span className="text-navy-700 group-hover:text-gold-600 text-sm font-medium flex items-center gap-1 transition-colors">
                  Read more <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
