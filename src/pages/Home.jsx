import { useEffect } from 'react';
import Hero from '../components/home/Hero';
import WelcomeSection from '../components/home/WelcomeSection';
import SchoolHighlights from '../components/home/SchoolHighlights';
import WhyChooseUs from '../components/home/WhyChooseUs';
import AcademicYearBanner from '../components/home/AcademicYearBanner';
import GalleryPreview from '../components/home/GalleryPreview';
import LatestUpdates from '../components/home/LatestUpdates';

export default function Home() {
  useEffect(() => {
    document.title = 'Don Bosco School, Itchiputhur | State Board School, Tamil Nadu';
  }, []);

  return (
    <>
      <Hero />
      <WelcomeSection />
      <SchoolHighlights />
      <WhyChooseUs />
      <AcademicYearBanner />
      <GalleryPreview />
      <LatestUpdates />
    </>
  );
}
