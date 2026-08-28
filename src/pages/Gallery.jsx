import { useEffect, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { galleryItems, galleryCategories } from '../data/gallery';
import Lightbox from '../components/ui/Lightbox';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import SectionTitle from '../components/ui/SectionTitle';
import schoolBuilding from '../assets/images/school-building.jpg';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex]   = useState(-1);

  const filtered = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const handlePrev = () => setLightboxIndex(i => (i - 1 + filtered.length) % filtered.length);
  const handleNext = () => setLightboxIndex(i => (i + 1) % filtered.length);

  useEffect(() => {
    document.title = 'Gallery | Don Bosco School, Itchiputhur';
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy-900 py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={schoolBuilding} alt="" className="w-full h-full object-cover" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 bg-navy-900/80" />
        <div className="container-max relative z-10 text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Photo Gallery</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">School Gallery</h1>
          <p className="text-navy-200 text-lg max-w-xl mx-auto">
            A glimpse of campus life, activities and facilities at Don Bosco School, Itchiputhur.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-py bg-white">
        <div className="container-max">
          <SectionTitle title="Our School in Pictures" subtitle="Gallery" align="center" />

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10" role="group" aria-label="Gallery filter">
            {galleryCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setLightboxIndex(-1); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 ${
                  activeCategory === cat.id
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'bg-cream-100 text-gray-600 hover:bg-navy-100 hover:text-navy-900'
                }`}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setLightboxIndex(i)}
                className="group relative rounded-xl overflow-hidden aspect-square focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 shadow-card hover:shadow-card-hover transition-shadow duration-300"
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
                    <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/40 transition-colors duration-300 flex items-center justify-center">
                      <ZoomIn className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow" aria-hidden="true" />
                    </div>
                  </>
                ) : (
                  <ImagePlaceholder label={item.title} aspectRatio="aspect-square" />
                )}

                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-950/80 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-medium truncate">{item.title}</p>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p>No photos in this category yet.</p>
            </div>
          )}

          <p className="text-center text-xs text-gray-400 mt-10">
            Gallery photos will be added as they become available. Placeholders indicate future photo locations.
          </p>
        </div>
      </section>

      <Lightbox
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}
