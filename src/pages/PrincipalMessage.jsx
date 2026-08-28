import { useEffect } from 'react';
import { User, Quote } from 'lucide-react';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import CTASection from '../components/ui/CTASection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import schoolBuilding from '../assets/images/school-building.jpg';

export default function PrincipalMessage() {
  const ref = useScrollReveal();

  useEffect(() => {
    document.title = "Principal's Message | Don Bosco School, Itchiputhur";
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
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">From the Desk of</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Principal's Message</h1>
          <p className="text-navy-200 text-lg">Don Bosco School, Itchiputhur</p>
        </div>
      </section>

      {/* Message */}
      <section className="section-py bg-white">
        <div className="container-max">
          <div ref={ref} className="reveal grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">

            {/* Left — Principal Photo */}
            <div className="lg:col-span-1 flex flex-col items-center">
              <div className="w-full max-w-xs">
                <div className="relative rounded-2xl overflow-hidden shadow-card-hover mb-6">
                  <ImagePlaceholder
                    label="Principal's Photograph"
                    aspectRatio="aspect-[3/4]"
                    className="rounded-2xl"
                  />
                </div>
                <div className="text-center bg-navy-900 rounded-xl px-6 py-5">
                  <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <User className="w-5 h-5 text-navy-950" aria-hidden="true" />
                  </div>
                  {/* Placeholder until name is provided */}
                  <p className="text-white font-serif font-bold text-lg mb-1">Principal</p>
                  <p className="text-gold-400 text-sm font-medium">Don Bosco School</p>
                  <p className="text-navy-400 text-xs mt-1">Itchiputhur, Tamil Nadu</p>
                </div>
              </div>
            </div>

            {/* Right — Message Content */}
            <div className="lg:col-span-2">
              <p className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3">A Warm Welcome</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-2">Message from the Principal</h2>
              <div className="flex items-center gap-2 mb-8">
                <span className="block w-10 h-1 bg-gold-500 rounded-full" />
                <span className="block w-4 h-1 bg-gold-300 rounded-full" />
              </div>

              {/* Pull quote */}
              <div className="relative bg-cream-50 border-l-4 border-gold-500 rounded-r-xl px-6 py-5 mb-8">
                <Quote className="w-8 h-8 text-gold-300 absolute top-4 right-4" aria-hidden="true" />
                <p className="text-navy-800 font-serif text-xl italic leading-relaxed">
                  "Education is not the filling of a pail, but the lighting of a fire. Our goal at Don Bosco School is to ignite the curiosity, discipline and character in every student."
                </p>
              </div>

              <div className="space-y-5 text-gray-600 leading-relaxed">
                <p>
                  Dear Parents, Students and Well-Wishers,
                </p>
                <p>
                  It is with great pleasure and a deep sense of responsibility that I welcome you to Don Bosco School, Itchiputhur. Our school stands committed to providing a learning environment that is nurturing, disciplined and focused on the all-round development of every child.
                </p>
                <p>
                  At Don Bosco School, we believe that education extends beyond textbooks and examinations. We strive to help each student discover their strengths, develop their character and build the values that will serve them throughout their lives. Our dedicated faculty works tirelessly to ensure that every student receives the guidance, support and encouragement they need to succeed.
                </p>
                <p>
                  We place equal importance on academic achievement, personal responsibility, discipline and co-curricular participation. Our goal is to prepare students not just for examinations, but for life itself.
                </p>
                <p>
                  To the parents who have trusted us with the education of your children — thank you. Your partnership is invaluable. Together, we can create the best possible foundation for your child's future.
                </p>
                <p>
                  To our students — I encourage you to approach every day with curiosity, sincerity and determination. The effort you invest in your education today will shape the opportunities available to you tomorrow.
                </p>
                <p>
                  We look forward to a fruitful academic year 2026–2027 and to welcoming new students and families into our school community.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-navy-900 font-semibold font-serif text-lg">Principal</p>
                <p className="text-gray-500 text-sm">Don Bosco School, Itchiputhur</p>
                <p className="text-gray-400 text-xs mt-1 italic">
                  [Name will be updated once provided by the school]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        subtitle="Admissions 2026–2027"
        title="Begin Your Child's Journey With Us"
        description="We welcome enquiries from parents interested in admissions for the academic year 2026–2027."
        buttons={[
          { label: 'Admission Enquiry', to: '/admissions', variant: 'primary' },
          { label: 'Contact School', to: '/contact', variant: 'outline-white' },
        ]}
      />
    </>
  );
}
