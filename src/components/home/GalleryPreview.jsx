import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { galleryItems } from '../../data/gallery';
import Lightbox from '../ui/Lightbox';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import SectionTitle from '../ui/SectionTitle';

const PREVIEW_COUNT = 6;

export default function GalleryPreview() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const preview = galleryItems.slice(0, PREVIEW_COUNT);

  const handlePrev = () =>
    setLightboxIndex(i => (i - 1 + preview.length) % preview.length);
  const handleNext = () =>
    setLightboxIndex(i => (i + 1) % preview.length);

  return (
    <section className="section-py bg-cream-50" aria-labelledby="gallery-preview-heading">
      <div className="container-max">
        <SectionTitle
          id="gallery-preview-heading"
          title="School Gallery"
          subtitle="Our Campus"
          align="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {preview.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setLightboxIndex(i)}
              className="group relative rounded-xl overflow-hidden aspect-video focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 shadow-card hover:shadow-card-hover transition-shadow duration-300"
              aria-label={`View ${item.title}`}
            >
              {item.src ? (
                <>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/40 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" aria-hidden="true" />
                  </div>
                </>
              ) : (
                <ImagePlaceholder label={item.title} aspectRatio="aspect-video" />
              )}
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-950/80 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-medium">{item.title}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center">
          <Link to="/gallery" className="btn-primary">
            View Complete Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <Lightbox
        items={preview}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
