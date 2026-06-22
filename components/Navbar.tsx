import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  activeSection: number;
  setActiveSection: (index: number) => void;
  sections: string[];
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, sections }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileOpen]);

  const handleNavClick = useCallback((index: number) => {
    setActiveSection(index);
    setIsMobileOpen(false);
  }, [setActiveSection]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-6 md:px-12" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-black/60 backdrop-blur-md rounded-full px-6 py-3 shadow-sm border border-white/5">
        
        {/* Logo */}
        <button onClick={() => handleNavClick(0)} className="text-xl font-heading font-bold tracking-tight text-white">
          Samuel<span className="text-primary">Xanda</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-2">
          {sections.map((label, index) => (
            <button
              key={label}
              onClick={() => handleNavClick(index)}
              aria-label={`Navigate to ${label} section`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                activeSection === index
                  ? 'bg-primary text-white shadow-md'
                  : 'text-gray-300 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            id="mobile-menu"
            className="absolute top-20 left-6 right-6 bg-dark-card rounded-2xl shadow-xl p-4 flex flex-col space-y-2 md:hidden border border-gray-800"
          >
            {sections.map((label, index) => (
              <button
                key={label}
                onClick={() => handleNavClick(index)}
                aria-label={`Navigate to ${label} section`}
                className={`w-full text-left px-4 py-3 rounded-xl capitalize font-medium transition-colors ${
                  activeSection === index
                    ? 'bg-primary/20 text-primary'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;