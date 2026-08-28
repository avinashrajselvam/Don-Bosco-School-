/**
 * Reusable section title with decorative gold underline.
 * @param {string} title - Main heading text
 * @param {string} subtitle - Optional subheading
 * @param {string} align - 'center' | 'left'
 * @param {string} theme - 'dark' | 'light' (for dark bg sections)
 */
export default function SectionTitle({ title, subtitle, align = 'center', theme = 'light' }) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={`mb-10 md:mb-14 ${isCenter ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${
          isDark ? 'text-gold-400' : 'text-gold-600'
        }`}>
          {subtitle}
        </p>
      )}
      <h2 className={`text-3xl md:text-4xl font-serif font-bold leading-tight ${
        isDark ? 'text-white' : 'text-navy-900'
      }`}>
        {title}
      </h2>
      {/* Decorative underline */}
      <div className={`mt-4 flex ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <span className="block w-12 h-1 bg-gold-500 rounded-full" />
        <span className="block w-4 h-1 bg-gold-300 rounded-full ml-1" />
      </div>
    </div>
  );
}
