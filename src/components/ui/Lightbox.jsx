import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';

/**
 * Full-screen lightbox for gallery images.
 * @param {Array}   items   - gallery items array
 * @param {number}  index   - currently open index (-1 = closed)
 * @param {Function} onClose
 * @param {Function} onPrev
 * @param {Function} onNext
 */
export default function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const isOpen = index >= 0;
  const item   = isOpen ? items[index] : null;

  // Keyboard navigation
  const handleKey = useCallback((e) => {
    if (!isOpen) return;
    if (e.key === 'Escape')    onClose();
    if (e.key === 'ArrowLeft') onPrev();
    if (e.key === 'ArrowRight') onNext();
  }, [isOpen, onClose, onPrev, onNext]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 lightbox-backdrop flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing: ${item?.title}`}
      onClick={onClose}
    >
      {/* Content box — stop propagation so clicking image doesn't close */}
      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gold-400 transition-colors z-10 p-2"
          aria-label="Close lightbox"
        >
          <X className="w-7 h-7" />
        </button>

        {/* Image */}
        <div className="w-full rounded-xl overflow-hidden shadow-2xl bg-navy-950">
          {item?.src ? (
            <img
              src={item.src}
              alt={item.alt}
              className="w-full max-h-[75vh] object-contain"
              loading="lazy"
            />
          ) : (
            <ImagePlaceholder label={item?.title} aspectRatio="aspect-video" />
          )}
        </div>

        {/* Caption */}
        {item?.title && (
          <p className="text-white font-medium mt-4 text-center">{item.title}</p>
        )}

        {/* Counter */}
        <p className="text-gray-400 text-sm mt-1">{index + 1} / {items.length}</p>
      </div>

      {/* Prev / Next buttons */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-gold-500 hover:text-navy-950 text-white rounded-full p-3 transition-all duration-200"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-gold-500 hover:text-navy-950 text-white rounded-full p-3 transition-all duration-200"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
