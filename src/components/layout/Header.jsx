import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';

const navLinks = [
  { to: '/',                  label: 'Home' },
  { to: '/about',             label: 'About Us' },
  { to: '/principal-message', label: "Principal's Message" },
  { to: '/academics',         label: 'Academics' },
  { to: '/facilities',        label: 'Facilities' },
  { to: '/gallery',           label: 'Gallery' },
  { to: '/contact',           label: 'Contact Us' },
];

export default function Header() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 relative py-1 ${
      isActive
        ? 'text-navy-900 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold-500'
        : 'text-gray-600 hover:text-navy-900'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-header' : 'shadow-sm'
      }`}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo + School Name */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0" aria-label="Don Bosco School Home">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-navy-900 flex items-center justify-center flex-shrink-0 group-hover:bg-navy-800 transition-colors duration-200">
              <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-gold-400" />
            </div>
            <div className="leading-tight">
              <div className="text-navy-900 font-bold text-base md:text-lg leading-none font-serif">
                Don Bosco School
              </div>
              <div className="text-gray-500 text-xs font-medium tracking-wide">
                Itchiputhur, Tamil Nadu
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
            {navLinks.map(link => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/admissions"
              className="btn-gold text-sm px-4 py-2 ml-2"
            >
              Admissions 2026–27
            </NavLink>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-navy-900 hover:bg-navy-50 transition-colors"
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100 ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="container-max py-4 flex flex-col gap-1" aria-label="Mobile navigation">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-navy-900 text-white'
                    : 'text-gray-700 hover:bg-navy-50 hover:text-navy-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/admissions"
            onClick={() => setMenuOpen(false)}
            className="btn-gold mt-3 justify-center text-sm"
          >
            Admissions 2026–27
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
