import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

export type ThemeMode = 'light' | 'dark' | 'system';

// --- Internal Component: SectionWrapper ---
// Handles scroll detection, wheel navigation events, and visual indicators.
interface SectionWrapperProps {
  children: React.ReactNode;
  onNavigateNext?: () => void;
  onNavigatePrev?: () => void;
  isActive: boolean;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ 
  children, 
  onNavigateNext, 
  onNavigatePrev,
  isActive 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [atTop, setAtTop] = useState(true);
  const [atBottom, setAtBottom] = useState(false);

  // Check scroll position to update state
  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    
    // Tolerance of 2px for calculation errors
    setAtTop(scrollTop <= 2);
    setAtBottom(Math.abs(scrollHeight - clientHeight - scrollTop) <= 2);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [isActive, children]);

  // Handle Wheel Event for Navigation
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Determine scroll direction
    // If we are essentially stationary, ignore (avoids noise)
    if (Math.abs(e.deltaY) < 10) return;

    if (e.deltaY > 0 && atBottom && onNavigateNext) {
      onNavigateNext();
    } else if (e.deltaY < 0 && atTop && onNavigatePrev) {
      onNavigatePrev();
    }
  };

  return (
    <div className="relative w-screen h-full overflow-hidden">
      {/* Scrollable Container */}
      <div 
        ref={scrollRef}
        className="w-full h-full overflow-y-auto panel-scroll relative scroll-smooth"
        onScroll={checkScroll}
        onWheel={handleWheel}
      >
        {children}
      </div>

      

      {/* Bottom Indicator (Next Section) */}
      <AnimatePresence>
        {isActive && atBottom && onNavigateNext && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none z-30 opacity-60 mix-blend-difference text-secondary dark:text-white"
          >
            <span className="text-[10px] uppercase tracking-widest font-semibold opacity-70">Scroll Up</span>
            <ChevronDown size={24} className="animate-bounce" />
          </motion.div>
        )}
      </AnimatePresence>



      {/* Top Indicator (Previous Section) */}
      <AnimatePresence>
        {isActive && atTop && onNavigatePrev && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none z-30 opacity-60 mix-blend-difference text-secondary dark:text-white"
          >
            <ChevronUp size={24} className="animate-bounce" />
            <span className="text-[10px] uppercase tracking-widest font-semibold opacity-70">Scroll Down</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


// --- Main App Component ---
export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>('system');
  const lastNavTime = useRef(0);

  // Handle Theme Changes
  useEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (mode: ThemeMode) => {
      root.classList.remove('dark');
      if (mode === 'dark' || (mode === 'system' && mediaQuery.matches)) {
        root.classList.add('dark');
      }
    };

    applyTheme(theme);

    const handleSystemChange = () => {
      if (theme === 'system') applyTheme('system');
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [theme]);

  // Handle Navigation
  const sections = ['home', 'about', 'projects', 'contact'];

  const navigateTo = (index: number) => {
    // Debounce check
    const now = Date.now();
    if (now - lastNavTime.current < 800) return; // 800ms cooldown
    
    if (index >= 0 && index < sections.length) {
      setActiveSection(index);
      lastNavTime.current = now;
    }
  };

  // Helper wrappers for callbacks
  const goNext = () => navigateTo(activeSection + 1);
  const goPrev = () => navigateTo(activeSection - 1);

  return (
    <div className="font-sans antialiased text-secondary dark:text-dark-text bg-neutral dark:bg-dark-bg transition-colors duration-500 w-screen h-[100dvh] overflow-hidden relative">
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={(idx) => { setActiveSection(idx); lastNavTime.current = Date.now(); }} 
        theme={theme}
        setTheme={setTheme}
        sections={sections}
      />
      
      {/* Main Sliding Container */}
      {/* Adjusted transition for smoothness (softer spring) */}
      <motion.div 
        className="flex w-[400vw] h-full"
        animate={{ x: `-${activeSection * 100}vw` }}
        transition={{ type: "spring", stiffness: 80, damping: 20, mass: 0.8 }}
      >
        <SectionWrapper 
          isActive={activeSection === 0} 
          onNavigateNext={goNext}
        >
          <Hero setActiveSection={(idx) => { setActiveSection(idx); lastNavTime.current = Date.now(); }} />
        </SectionWrapper>

        <SectionWrapper 
          isActive={activeSection === 1} 
          onNavigateNext={goNext}
          onNavigatePrev={goPrev}
        >
          <About />
        </SectionWrapper>
        
        <SectionWrapper 
          isActive={activeSection === 2} 
          onNavigateNext={goNext}
          onNavigatePrev={goPrev}
        >
          <Projects />
        </SectionWrapper>
        
        <SectionWrapper 
          isActive={activeSection === 3} 
          onNavigatePrev={goPrev}
        >
          <Contact />
        </SectionWrapper>
      </motion.div>

      {/* Desktop Side Navigation Arrows */}
      <div className="hidden md:block fixed top-1/2 left-4 z-40 -translate-y-1/2">
        {activeSection > 0 && (
          <button 
            onClick={goPrev}
            className="p-3 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-md hover:bg-primary/20 text-secondary dark:text-white transition-all shadow-lg"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
        )}
      </div>
      <div className="hidden md:block fixed top-1/2 right-4 z-40 -translate-y-1/2">
        {activeSection < sections.length - 1 && (
          <button 
            onClick={goNext}
            className="p-3 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-md hover:bg-primary/20 text-secondary dark:text-white transition-all shadow-lg"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        )}
      </div>
      
      {/* Page Indicators */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-50">
        {sections.map((_, idx) => (
          <button
            key={idx}
            onClick={() => { setActiveSection(idx); lastNavTime.current = Date.now(); }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === activeSection 
                ? 'bg-primary w-8' 
                : 'bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
};