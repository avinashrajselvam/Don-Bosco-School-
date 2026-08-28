import Header from './Header';
import Footer from './Footer';
import AnnouncementTicker from '../ui/AnnouncementTicker';
import FloatingContact from '../ui/FloatingContact';

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <AnnouncementTicker />
      {/* Offset for fixed header (h-16 md:h-20) + ticker (h-10) */}
      <main className="flex-1 pt-[104px] md:pt-[120px]">
        {children}
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
