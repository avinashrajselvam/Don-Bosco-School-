import { useEffect } from 'react';
import { Target, Eye, Heart, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import CTASection from '../components/ui/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import schoolBuilding from '../assets/images/school-building.jpg';

const vision = "To be a centre of quality education that nurtures every student's academic potential, personal character and social responsibility in a disciplined and supportive environment.";
const mission = "To provide a high-quality State Board education that fosters academic excellence, instils strong values, builds character and prepares students to become responsible citizens and confident individuals.";
const values = [
  "Academic Excellence",
  "Discipline and Integrity",
  "Respect and Compassion",
  "Personal Responsibility",
  "Continuous Learning",
  "Community and Belonging",
];

export default function About() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();

  useEffect(() => {
    document.title = 'About Us | Don Bosco School, Itchiputhur';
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
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">About Don Bosco School</h1>
          <p className="text-navy-200 text-lg max-w-2xl mx-auto">
            Committed to quality education, character development and the holistic growth of every student.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="section-py bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <div ref={ref1} className="reveal">
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
                <img
                  src={schoolBuilding}
                  alt="Don Bosco School building"
                  className="w-full h-72 md:h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-white font-bold font-serif text-lg">Don Bosco School</p>
                  <p className="text-gold-300 text-sm">Itchiputhur, Tamil Nadu</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-2">About Our School</h2>
              <div className="flex items-center gap-2 mb-6">
                <span className="block w-10 h-1 bg-gold-500 rounded-full" />
                <span className="block w-4 h-1 bg-gold-300 rounded-full" />
              </div>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Don Bosco School, Itchiputhur is a State Board school located in Tamil Nadu, India. The school is committed to delivering quality education in a structured, safe and encouraging environment.
                </p>
                <p>
                  Our educational approach centres on the all-round development of each student — academic achievement, moral character, physical well-being and social responsibility. We believe every child has potential that, when nurtured with care and discipline, can lead to meaningful growth.
                </p>
                <p>
                  With a dedicated faculty and a student-centred approach to learning, Don Bosco School strives to provide an environment where students feel supported, valued and motivated to reach their goals.
                </p>
              </div>
            </div>
          </div>

          {/* Vision, Mission, Values */}
          <div ref={ref2} className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Vision */}
            <div className="reveal reveal-delay-1 card border-t-4 border-navy-900 text-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-navy-900 transition-colors duration-300">
                <Eye className="w-7 h-7 text-navy-700 group-hover:text-white transition-colors duration-300" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy-900 mb-4">Our Vision</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{vision}</p>
            </div>

            {/* Mission */}
            <div className="reveal reveal-delay-2 card border-t-4 border-gold-500 text-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-gold-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gold-500 transition-colors duration-300">
                <Target className="w-7 h-7 text-gold-600 group-hover:text-white transition-colors duration-300" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy-900 mb-4">Our Mission</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{mission}</p>
            </div>

            {/* Values */}
            <div className="reveal reveal-delay-3 card border-t-4 border-navy-700 text-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-navy-700 transition-colors duration-300">
                <Heart className="w-7 h-7 text-navy-700 group-hover:text-white transition-colors duration-300" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy-900 mb-5">Our Values</h3>
              <ul className="space-y-2 text-left">
                {values.map(v => (
                  <li key={v} className="flex items-center gap-2 text-gray-600 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-gold-500 flex-shrink-0" aria-hidden="true" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      <CTASection
        subtitle="Admissions Open"
        title="Academic Year 2026–2027"
        description="Begin your child's educational journey with Don Bosco School. Contact us to learn more about the admission process."
        buttons={[
          { label: 'Admission Enquiry', to: '/admissions', variant: 'primary' },
          { label: 'Contact Us', to: '/contact', variant: 'outline-white' },
        ]}
      />
    </>
  );
}
