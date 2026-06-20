import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { trackEvent } from '../lib/tracker';


interface HeroProps {
  setActiveSection: (index: number) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveSection }) => {
  return (
    <section className="min-h-[100dvh] w-full flex items-center justify-center px-6 relative overflow-hidden bg-neutral dark:bg-dark-bg transition-colors duration-500">
      
      {/* Background Decor */}
      <div aria-hidden="true" className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-blue-500/10 dark:bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-purple-500/10 dark:bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 pt-20 lg:pt-0 text-center lg:text-left"
        >
          <div>
                      <h1 className="text-5xl md:text-7xl font-heading font-bold text-secondary dark:text-white leading-tight">
              NIYOMUGABO Samuel,
              <span className="md:whitespace-nowrap block md:inline italic text-2xl md:text-3xl font-semibold text-accent dark:text-gray-300 animate-wiggle">
              &nbsp; a.k.a Samuel Xanda
              </span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-medium text-gray-500 dark:text-dark-muted mt-4">
              CEO & Founder, Youth Innovators Hub <br/> UI/UX Designer & Web Developer
            </h2>
          </div>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed mx-auto lg:mx-0">
            I design and build user-friendly digital products while leading Youth Innovators Hub to empower young innovators.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
            <button 
              onClick={() => {
                trackEvent('hero_cta_click', { target: 'projects' });
                setActiveSection(2);
              }}
              className="group px-8 py-3 bg-primary text-white rounded-full font-semibold shadow-lg hover:shadow-primary/50 hover:bg-blue-600 transition-all flex items-center gap-2"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => {
                trackEvent('hero_cta_click', { target: 'contact' });
                setActiveSection(3);
              }}
              className="px-8 py-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-white rounded-full font-semibold shadow-sm hover:border-primary hover:text-primary dark:hover:text-primary transition-all flex items-center gap-2"
            >
              Contact Me
              <Mail size={18} />
            </button>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
          role="img"
          aria-label="Samuel Xanda portrait photograph"
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            {/* Profile image with gradient mask */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut", delay: 0.5 }}
                className="w-[60vw] max-w-[744px] h-auto aspect-[744/992] rounded-xl shadow-2xl bg-cover bg-center"
                style={{
                  backgroundImage: `url(Hero.jpeg)`,
                  WebkitMaskImage: "linear-gradient(135deg, transparent 0%, black 100%)",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskSize: "cover",
                  maskImage: "linear-gradient(135deg, transparent 0%, black 100%)",
                  maskRepeat: "no-repeat",
                  maskSize: "cover",
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;