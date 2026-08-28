import { useEffect } from 'react';
import SectionTitle from '../components/ui/SectionTitle';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import CTASection from '../components/ui/CTASection';
import { facilities } from '../data/highlights';
import { useScrollReveal } from '../hooks/useScrollReveal';
import schoolBuilding from '../assets/images/school-building.jpg';

export default function Facilities() {
  const ref = useScrollReveal();

  useEffect(() => {
    document.title = 'Facilities | Don Bosco School, Itchiputhur';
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
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Campus</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Facilities</h1>
          <p className="text-navy-200 text-lg max-w-2xl mx-auto">
            Don Bosco School provides a safe, supportive and well-equipped environment for student learning and development.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="section-py bg-white">
        <div className="container-max">
          <SectionTitle
            title="School Facilities"
            subtitle="Infrastructure"
            align="center"
          />
          <p className="text-center text-gray-500 text-sm mb-10 max-w-xl mx-auto">
            The facilities listed below represent those available at or being developed for Don Bosco School. Items marked as "coming soon" will be updated as information is confirmed.
          </p>

          <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, i) => {
              const Icon = facility.icon;
              return (
                <div
                  key={facility.id}
                  className={`reveal reveal-delay-${(i % 3) + 1} card group hover:-translate-y-1 transition-transform duration-300 overflow-hidden`}
                >
                  {/* Image area */}
                  <div className="rounded-xl overflow-hidden mb-5">
                    <ImagePlaceholder label={facility.imagePlaceholder} aspectRatio="aspect-video" />
                  </div>

                  {/* Icon + Title */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center flex-shrink-0 group-hover:bg-navy-900 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-navy-700 group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-navy-900 font-semibold">{facility.title}</h3>
                        {!facility.confirmed && (
                          <span className="text-xs bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-full font-medium">
                            To confirm
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed">{facility.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-xs text-gray-400 mt-10">
            Facility details will be updated as confirmed by the school. Images will be added once available.
          </p>
        </div>
      </section>

      <CTASection
        subtitle="Admissions Open"
        title="Give Your Child the Right Start"
        description="Enquire about admissions for the academic year 2026–2027 and discover the learning environment at Don Bosco School."
        buttons={[
          { label: 'Admission Enquiry', to: '/admissions', variant: 'primary' },
          { label: 'Contact Us', to: '/contact', variant: 'outline-white' },
        ]}
      />
    </>
  );
}
