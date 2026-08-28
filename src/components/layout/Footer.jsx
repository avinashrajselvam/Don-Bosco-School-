import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail } from 'lucide-react';
import schoolInfo from '../../data/schoolInfo';

// Inline SVG social icons (lucide-react does not export social media icons)
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const quickLinks = [
  { to: '/',                  label: 'Home' },
  { to: '/about',             label: 'About Us' },
  { to: '/academics',         label: 'Academics' },
  { to: '/admissions',        label: 'Admissions' },
  { to: '/facilities',        label: 'Facilities' },
  { to: '/gallery',           label: 'Gallery' },
  { to: '/contact',           label: 'Contact Us' },
];

const moreLinks = [
  { to: '/principal-message', label: "Principal's Message" },
  { to: '/admissions',        label: 'Admission Enquiry' },
  { to: '/contact',           label: 'Contact School' },
  { to: '#',                  label: 'Privacy Policy' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-gray-300">
      {/* Main footer */}
      <div className="container-max py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-navy-950" />
              </div>
              <div>
                <div className="text-white font-bold font-serif text-base leading-tight">Don Bosco School</div>
                <div className="text-gray-400 text-xs">Itchiputhur, Tamil Nadu</div>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              A place where knowledge, character and discipline grow together. Nurturing students for academic excellence and personal growth.
            </p>
            {/* Social — only show if provided */}
            {(schoolInfo.social.facebook || schoolInfo.social.instagram || schoolInfo.social.youtube) && (
              <div className="flex gap-3">
                {schoolInfo.social.facebook  && <a href={schoolInfo.social.facebook}  target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-colors"><FacebookIcon /></a>}
                {schoolInfo.social.instagram && <a href={schoolInfo.social.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-colors"><InstagramIcon /></a>}
                {schoolInfo.social.youtube   && <a href={schoolInfo.social.youtube}   target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-colors"><YoutubeIcon /></a>}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-gold-400 text-sm transition-colors duration-150 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Information</h3>
            <ul className="space-y-2.5">
              {moreLinks.map(link => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-gold-400 text-sm transition-colors duration-150 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  {schoolInfo.location.fullAddress || 'Itchiputhur, Tamil Nadu, India'}
                </span>
              </li>
              {schoolInfo.contact.phone ? (
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold-500 flex-shrink-0" />
                  <a href={`tel:${schoolInfo.contact.phone}`} className="text-gray-400 hover:text-gold-400 text-sm transition-colors">
                    {schoolInfo.contact.phone}
                  </a>
                </li>
              ) : (
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold-500 flex-shrink-0" />
                  <span className="text-gray-500 text-sm italic">Contact number — coming soon</span>
                </li>
              )}
              {schoolInfo.contact.email ? (
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold-500 flex-shrink-0" />
                  <a href={`mailto:${schoolInfo.contact.email}`} className="text-gray-400 hover:text-gold-400 text-sm transition-colors break-all">
                    {schoolInfo.contact.email}
                  </a>
                </li>
              ) : (
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold-500 flex-shrink-0" />
                  <span className="text-gray-500 text-sm italic">Email — coming soon</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <div className="container-max py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {year} Don Bosco School, Itchiputhur. All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs">
            State Board School, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
