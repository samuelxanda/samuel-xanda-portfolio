import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  activeSection: number;
  setActiveSection: (index: number) => void;
  sections: string[];
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, sections, isDark, toggleTheme }) => {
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
      <div className="max-w-7xl mx-auto flex justify-between items-center dark:bg-black/60 bg-white/80 backdrop-blur-md rounded-full px-6 py-3 shadow-sm border dark:border-white/5 border-gray-200 transition-colors duration-500">
        
        {/* Logo */}
        <button onClick={() => handleNavClick(0)} className="text-xl font-heading font-bold tracking-tight dark:text-white text-gray-900 transition-colors duration-500">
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
                  : 'dark:text-gray-300 text-gray-600 dark:hover:bg-white/10 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
          {/* Theme Toggle - Desktop */}
          <button
            onClick={toggleTheme}
            className="ml-4 p-2 rounded-full dark:text-gray-300 text-gray-700 dark:hover:bg-white/15 hover:bg-gray-200/80 transition-all duration-300 active:scale-90"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle - Mobile */}
          <button
            onClick={toggleTheme}
            className="md:hidden p-2 rounded-full dark:text-gray-300 text-gray-700 dark:hover:bg-white/15 hover:bg-gray-200/80 transition-all duration-300 active:scale-90"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="md:hidden dark:text-white text-gray-900 transition-colors duration-500"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            id="mobile-menu"
            className="absolute top-20 left-6 right-6 dark:bg-dark-card bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-4 flex flex-col space-y-2 md:hidden border dark:border-gray-800 border-gray-200 transition-colors duration-500"
          >
            {sections.map((label, index) => (
              <button
                key={label}
                onClick={() => handleNavClick(index)}
                aria-label={`Navigate to ${label} section`}
                className={`w-full text-left px-4 py-3 rounded-xl capitalize font-medium transition-colors ${
                  activeSection === index
                    ? 'bg-primary/20 text-primary'
                    : 'dark:text-gray-300 text-gray-600 dark:hover:bg-white/5 hover:bg-gray-100'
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