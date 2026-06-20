import React, { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import StartProject from './StartProject';

const Admin = lazy(() => import('./Admin'));
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { SERVICE_CATEGORIES } from './constants';
import { ServiceCard } from './components/ServiceCard';
import { ProcessSection } from './components/ProcessSection';
import { initTracking, trackPageview } from './lib/tracker';

function AppRoutes() {
  const location = useLocation();

  // Track pageviews on mount and route change
  useEffect(() => {
    trackPageview(location.pathname);
  }, [location.pathname]);

  return <AppContent />;
}

// --- Main App Component ---
export const App: React.FC = () => {
  // Initialize analytics tracking on mount
  useEffect(() => {
    initTracking();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/start-project" element={<StartProject />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={null}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="/*" element={<AppRoutes />} />
      </Routes>
    </Router>
  );
};

function AppContent() {
  const [activeSection, setActiveSection] = useState(0);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  const [activeTab, setActiveTab] = useState(SERVICE_CATEGORIES[0].id);

  const activeCategory = SERVICE_CATEGORIES.find(c => c.id === activeTab) || SERVICE_CATEGORIES[0];

  const sections = ['home', 'about', 'projects', 'service', 'contact'];

  // Set dark mode on mount
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Scroll spy to detect active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sectionsRef.current.length - 1; i >= 0; i--) {
        const section = sectionsRef.current[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigate to section by scrolling
  const navigateToSection = (index: number) => {
    const section = sectionsRef.current[index];
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants for sections
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/start-project" element={<StartProject />} />
        <Route path="/*" element={
          <div className="font-sans antialiased text-dark-text bg-dark-bg w-full min-h-screen overflow-x-hidden">
            <Navbar 
              activeSection={activeSection} 
              setActiveSection={navigateToSection} 
              sections={sections}
            />
            {/* Main Vertical Scroll Container */}
            <main className="w-full">
              <motion.section 
                ref={(el) => { sectionsRef.current[0] = el; }}
                id="home"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={sectionVariants}
                className="min-h-screen"
              >
                <Hero setActiveSection={navigateToSection} />
              </motion.section>

              <motion.section 
                ref={(el) => { sectionsRef.current[1] = el; }}
                id="about"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={sectionVariants}
              >
                <About />
              </motion.section>
              
          <motion.section 
            ref={(el) => { sectionsRef.current[2] = el; }}
            id="projects"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={sectionVariants}
          >
            <Projects />
          </motion.section>

          <motion.section
            ref={(el) => { sectionsRef.current[3] = el; }}
            id="service"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
          >
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32 flex flex-col items-center">
              {/* Section Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center mb-6 text-white">
                Services
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-zinc-400 text-center mb-12 max-w-2xl">
                Explore my service offerings, tailored to your needs and project stage.
              </p>

              {/* Tab Navigation */}
              <div className="flex flex-col items-center md:flex-row md:items-center md:justify-between gap-6 mb-12 pb-6">
                {/* Modern pill-style tab nav */}
                <div className="flex w-full justify-center md:justify-start gap-2 sm:gap-4 md:gap-6 overflow-x-auto no-scrollbar scroll-smooth bg-zinc-900/70 rounded-full p-2 px-3 border border-zinc-800 shadow-inner max-w-full whitespace-nowrap">
                  {SERVICE_CATEGORIES.map((cat, idx) => {
                    // Short labels for mobile: 0=Business, 1=Founder, 2=Startups
                    const shortLabels = ['Business', 'Founder', 'Startups'];
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setActiveTab(cat.id)}
                        className={`
                          relative px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide uppercase rounded-full transition-all duration-300 whitespace-nowrap
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                          ${activeTab === cat.id
                            ? 'bg-blue-500 text-white shadow-lg scale-105'
                            : 'bg-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white'}
                        `}
                        aria-current={activeTab === cat.id ? 'page' : undefined}
                      >
                        <span className="block sm:hidden">{shortLabels[idx] || cat.label}</span>
                        <span className="hidden sm:block">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 w-full mb-20">
                {activeCategory.tiers.map((tier) => (
                  <ServiceCard key={tier.id} tier={tier} />
                ))}
              </div>
            </section>

              {/* Process Section */}
              <ProcessSection />
          </motion.section>

          <motion.section 
            ref={(el) => { sectionsRef.current[4] = el; }}
            id="contact"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
          >
            <Contact />
          </motion.section>
            </main>
          </div>
        } />
      </Routes>
    </Router>
  );
};