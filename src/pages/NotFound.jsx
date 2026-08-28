import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center bg-cream-50">
      <div className="text-center px-4">
        <p className="text-gold-500 text-sm font-semibold uppercase tracking-widest mb-4">Error 404</p>
        <h1 className="text-7xl md:text-9xl font-serif font-bold text-navy-900 mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-serif font-semibold text-navy-800 mb-4">Page Not Found</h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8 leading-relaxed">
          The page you are looking for doesn't exist or has been moved. Please check the URL or return to the home page.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link to="/contact" className="btn-outline">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
