import React, { useState } from 'react';
import { Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  activeSection: number;
  setActiveSection: (index: number) => void;
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  sections: string[];
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, theme, setTheme, sections }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const ThemeIcon = () => {
    switch (theme) {
      case 'dark': return <Moon size={20} />;
      case 'light': return <Sun size={20} />;
      default: return <Monitor size={20} />;
    }
  };

  const cycleTheme = () => {
    if (theme === 'system') setTheme('light');
    else if (theme === 'light') setTheme('dark');
    else setTheme('system');
  };

  const handleNavClick = (index: number) => {
    setActiveSection(index);
    setIsMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/80 dark:bg-black/60 backdrop-blur-md rounded-full px-6 py-3 shadow-sm border border-white/20 dark:border-white/5 transition-colors duration-500">
        
        {/* Logo */}
        <button onClick={() => handleNavClick(0)} className="text-xl font-heading font-bold tracking-tight text-secondary dark:text-white">
          Samuel<span className="text-primary">Xanda</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-2">
          {sections.map((label, index) => (
            <button
              key={label}
              onClick={() => handleNavClick(index)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                activeSection === index
                  ? 'bg-primary text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={cycleTheme}
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            title={`Current theme: ${theme}`}
          >
            <ThemeIcon />
          </button>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-secondary dark:text-white"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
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
            className="absolute top-20 left-6 right-6 bg-white dark:bg-dark-card rounded-2xl shadow-xl p-4 flex flex-col space-y-2 md:hidden border border-gray-100 dark:border-gray-800"
          >
            {sections.map((label, index) => (
              <button
                key={label}
                onClick={() => handleNavClick(index)}
                className={`w-full text-left px-4 py-3 rounded-xl capitalize font-medium transition-colors ${
                  activeSection === index
                    ? 'bg-primary/10 text-primary dark:bg-primary/20'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5'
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