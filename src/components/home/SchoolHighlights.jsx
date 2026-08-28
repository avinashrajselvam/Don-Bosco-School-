import SectionTitle from '../ui/SectionTitle';
import { highlights } from '../../data/highlights';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function SchoolHighlights() {
  const ref = useScrollReveal();

  return (
    <section className="section-py bg-cream-50" aria-labelledby="highlights-heading">
      <div className="container-max">
        <SectionTitle
          id="highlights-heading"
          title="What Makes Us Distinctive"
          subtitle="School Highlights"
          align="center"
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            const isGold = item.color === 'gold';

            return (
              <div
                key={item.id}
                className={`reveal reveal-delay-${i + 1} card group text-center hover:-translate-y-1 transition-transform duration-300`}
              >
                {/* Icon circle */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors duration-300 ${
                  isGold
                    ? 'bg-gold-50 text-gold-600 group-hover:bg-gold-500 group-hover:text-white'
                    : 'bg-navy-50 text-navy-700 group-hover:bg-navy-900 group-hover:text-white'
                }`}>
                  <Icon className="w-8 h-8" aria-hidden="true" />
                </div>

                <h3 className="text-navy-900 font-semibold text-lg mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
