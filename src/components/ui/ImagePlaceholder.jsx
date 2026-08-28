import { Image } from 'lucide-react';

/**
 * Elegant image placeholder used when actual school photos are not yet available.
 * @param {string} label - Descriptive label for the image
 * @param {string} className - Additional CSS classes
 * @param {string} aspectRatio - Tailwind aspect ratio class, e.g. 'aspect-video'
 */
export default function ImagePlaceholder({ label = 'School Photo', className = '', aspectRatio = 'aspect-video' }) {
  return (
    <div className={`img-placeholder ${aspectRatio} w-full ${className}`} role="img" aria-label={label}>
      <Image className="w-10 h-10 text-navy-200 mb-3" aria-hidden="true" />
      <p className="text-navy-400 text-sm font-medium text-center px-4">{label}</p>
      <p className="text-navy-300 text-xs mt-1">Photo coming soon</p>
    </div>
  );
}
