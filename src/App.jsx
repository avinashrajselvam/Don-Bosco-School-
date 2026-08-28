import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/layout/Layout';
import Home             from './pages/Home';
import About            from './pages/About';
import PrincipalMessage from './pages/PrincipalMessage';
import Academics        from './pages/Academics';
import Admissions       from './pages/Admissions';
import Facilities       from './pages/Facilities';
import Gallery          from './pages/Gallery';
import Contact          from './pages/Contact';
import NotFound         from './pages/NotFound';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/about"             element={<About />} />
          <Route path="/principal-message" element={<PrincipalMessage />} />
          <Route path="/academics"         element={<Academics />} />
          <Route path="/admissions"        element={<Admissions />} />
          <Route path="/facilities"        element={<Facilities />} />
          <Route path="/gallery"           element={<Gallery />} />
          <Route path="/contact"           element={<Contact />} />
          <Route path="*"                  element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
