import { lazy, Suspense, useCallback, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ScrollToTop';
import Preloader from './components/Preloader';
import RouteLoader from './components/RouteLoader';

// Lazy-loaded pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));

/* ---------------------------------------------------------------------------
 * TEMPORARILY DISABLED PAGES
 * The page components still live in src/pages/ and are fully intact.
 * To bring any of them back: uncomment its import below and its <Route> in
 * the Routes block, then uncomment the matching entry in
 * components/layout/Navbar.jsx and components/layout/Footer.jsx.
 * ------------------------------------------------------------------------- */
// const Portfolio = lazy(() => import('./pages/Portfolio'));
// const Careers = lazy(() => import('./pages/Careers'));
// const Internship = lazy(() => import('./pages/Internship'));

export default function App() {
  // Hidden until the boot preloader hands over — on every load and refresh.
  const [revealed, setRevealed] = useState(false);
  const reveal = useCallback(() => setRevealed(true), []);

  return (
    <HelmetProvider>
      <ThemeProvider>
        <Preloader onReveal={reveal} />
        <Router>
          <ScrollToTop />
          <div
            className="flex flex-col min-h-screen"
            style={{
              opacity: revealed ? 1 : 0,
              transition: 'opacity 0.6s ease',
            }}
          >
            <Navbar />
            <main className="flex-grow">
              <Suspense fallback={<RouteLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  <Route path="/contact" element={<Contact />} />

                  {/* Temporarily disabled — see the imports at the top of this file.
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/internship" element={<Internship />} />
                  */}

                  {/* Old/removed URLs land on the homepage instead of a blank screen */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </HelmetProvider>
  );
}
