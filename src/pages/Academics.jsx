import { useEffect } from 'react';
import { BookOpen, Users, Lightbulb, Award, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import CTASection from '../components/ui/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import schoolBuilding from '../assets/images/school-building.jpg';

const curriculum = [
  { level: 'Primary Education',    classes: 'Classes I – V',    desc: 'Building a strong foundation in language, mathematics, science and social studies through engaging, student-centred learning.' },
  { level: 'Middle School',        classes: 'Classes VI – VIII', desc: 'Developing critical thinking, subject-specific knowledge and co-curricular participation to support holistic student growth.' },
  { level: 'Secondary Education',  classes: 'Classes IX – X',   desc: 'Preparing students for the Tamil Nadu State Board examinations with a focus on academic excellence and thorough subject mastery.' },
  { level: 'Higher Secondary',     classes: 'Classes XI – XII',  desc: 'Advanced subject specialisation preparing students for higher education, competitive examinations and career pathways.' },
];

const approach = [
  { icon: BookOpen,  title: 'Classroom Learning',     desc: 'Structured, syllabus-aligned classroom instruction delivered by experienced faculty.' },
  { icon: Lightbulb, title: 'Practical Learning',     desc: 'Hands-on activities, demonstrations and experiments to deepen understanding.' },
  { icon: Users,     title: 'Student Participation',  desc: 'Encouraging active participation, group work and student-led discussions.' },
  { icon: Award,     title: 'Co-curricular Learning', desc: 'Sports, cultural activities and programmes that complement academic learning.' },
];

export default function Academics() {
  const ref = useScrollReveal();

  useEffect(() => {
    document.title = 'Academics | Don Bosco School, Itchiputhur';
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
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Education</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Academics</h1>
          <p className="text-navy-200 text-lg max-w-2xl mx-auto">
            A commitment to quality State Board education, academic excellence and the complete development of every student.
          </p>
        </div>
      </section>

      {/* Academic Excellence */}
      <section className="section-py bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Commitment</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-2">Academic Excellence</h2>
              <div className="flex items-center gap-2 mb-6">
                <span className="block w-10 h-1 bg-gold-500 rounded-full" />
                <span className="block w-4 h-1 bg-gold-300 rounded-full" />
              </div>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Don Bosco School, Itchiputhur follows the Tamil Nadu State Board curriculum, providing students with a structured, comprehensive and quality education from the primary to the higher secondary level.
                </p>
                <p>
                  Our academic programme is designed to develop not only subject-specific knowledge but also analytical thinking, problem-solving skills and a love for learning that will serve students throughout their educational journey.
                </p>
                <p>
                  Every student receives personal attention from our dedicated teachers who are committed to ensuring academic progress and overall development.
                </p>
              </div>
              <div className="mt-8 bg-cream-50 rounded-xl p-5 border border-cream-200">
                <p className="text-navy-900 font-semibold mb-1">Academic Year</p>
                <p className="text-3xl font-serif font-bold text-gold-600">2026–2027</p>
                <p className="text-gray-500 text-sm mt-1">Tamil Nadu State Board</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Quality Education',        icon: '📚' },
                { label: 'Experienced Faculty',       icon: '👨‍🏫' },
                { label: 'Structured Curriculum',    icon: '📋' },
                { label: 'Student Support',           icon: '🤝' },
                { label: 'Co-curricular Activities', icon: '🎭' },
                { label: 'Academic Guidance',         icon: '🎯' },
              ].map(item => (
                <div key={item.label} className="card flex items-center gap-3 hover:-translate-y-0.5 transition-transform duration-200">
                  <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                  <span className="text-sm font-medium text-navy-800">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum */}
          <SectionTitle title="Curriculum" subtitle="Classes Offered" align="center" />
          <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {curriculum.map((item, i) => (
              <div key={item.level} className={`reveal reveal-delay-${i + 1} card group hover:-translate-y-1 transition-transform duration-300 border-t-4 border-navy-900`}>
                <div className="w-10 h-10 bg-navy-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-navy-900 transition-colors duration-300">
                  <BookOpen className="w-5 h-5 text-navy-700 group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                </div>
                <p className="text-gold-600 text-xs font-semibold uppercase tracking-wider mb-1">{item.classes}</p>
                <h3 className="text-navy-900 font-semibold text-base mb-3">{item.level}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                <p className="mt-4 text-xs text-gray-400 italic">[Confirm with school which classes are available]</p>
              </div>
            ))}
          </div>

          {/* Learning Approach */}
          <SectionTitle title="Our Learning Approach" subtitle="How We Teach" align="center" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approach.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card text-center group hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-14 h-14 bg-gold-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-gold-500 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-gold-600 group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-navy-900 font-semibold text-base mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        subtitle="Admissions Open"
        title="Join Don Bosco School — 2026–2027"
        description="Secure your child's place in our school. Enquire now about admissions for the academic year 2026–2027."
        buttons={[
          { label: 'Apply Now', to: '/admissions', variant: 'primary' },
          { label: 'Contact Us', to: '/contact', variant: 'outline-white' },
        ]}
      />
    </>
  );
}
