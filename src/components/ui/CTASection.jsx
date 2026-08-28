import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * A visually prominent call-to-action section.
 * @param {string} subtitle - Small label above heading
 * @param {string} title - Main heading
 * @param {string} description - Body text
 * @param {Array}  buttons - [{label, to, variant: 'primary'|'outline-white'}]
 */
export default function CTASection({ subtitle, title, description, buttons = [] }) {
  return (
    <section className="bg-navy-900 section-py relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-navy-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold-500 rounded-full translate-y-1/2 -translate-x-1/2 opacity-10" aria-hidden="true" />

      <div className="container-max relative z-10 text-center">
        {subtitle && (
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">{subtitle}</p>
        )}
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 leading-tight">
          {title}
        </h2>
        {description && (
          <p className="text-navy-200 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            {description}
          </p>
        )}
        {buttons.length > 0 && (
          <div className="flex flex-wrap gap-4 justify-center">
            {buttons.map((btn, i) => (
              <Link
                key={i}
                to={btn.to}
                className={btn.variant === 'outline-white' ? 'btn-outline-white' : 'btn-gold'}
              >
                {btn.label}
                {btn.variant !== 'outline-white' && <ArrowRight className="w-4 h-4" />}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
