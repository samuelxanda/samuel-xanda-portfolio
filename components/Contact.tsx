import React from 'react';
import { Mail, Linkedin, Github, Twitter, Instagram } from 'lucide-react';
import { trackEvent } from '../lib/tracker';

const Contact: React.FC = () => {
  return (
    <section className="min-h-[100dvh] w-full flex items-center justify-center bg-secondary dark:bg-black text-white px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Call to Action */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
            Interested in collaborating?
          </h2>
          <p className="text-gray-400 text-lg max-w-md">
            Whether you have a project in mind or just want to chat about design, tech, or youth innovation, I’d love to hear from you.
          </p>
          
          <div className="pt-8">
             <a href="https://wa.me/250791845268" target="_blank" onClick={() => trackEvent('contact_link_click', { platform: 'whatsapp' })} className="inline-block px-10 py-4 bg-primary text-white rounded-full font-bold shadow-xl hover:bg-white hover:text-primary transition-colors duration-300 transform hover:-translate-y-1">
                Say Hello
             </a>
          </div>
        </div>

        {/* Right Social Links */}
        <div className="flex flex-col md:items-end gap-8">
            <div className="flex gap-6" role="list" aria-label="Social and contact links">
                <a href="https://www.linkedin.com/in/niyomugabo-samuel/" target="_blank" aria-label="LinkedIn profile" onClick={() => trackEvent('contact_link_click', { platform: 'linkedin' })} className="p-4 bg-white/10 rounded-full hover:bg-primary hover:scale-110 transition-all duration-300 group backdrop-blur-sm border border-white/5">
                    <Linkedin size={24} className="text-white" />
                </a>
                <a href="https://github.com/samuelxanda" target="_blank" aria-label="GitHub profile" onClick={() => trackEvent('contact_link_click', { platform: 'github' })} className="p-4 bg-white/10 rounded-full hover:bg-primary hover:scale-110 transition-all duration-300 group backdrop-blur-sm border border-white/5">
                    <Github size={24} className="text-white" />
                </a>
                <a href="https://www.instagram.com/niyo_x_samuel/" target="_blank" aria-label="Instagram profile" onClick={() => trackEvent('contact_link_click', { platform: 'instagram' })} className="p-4 bg-white/10 rounded-full hover:bg-primary hover:scale-110 transition-all duration-300 group backdrop-blur-sm border border-white/5">
                    <Instagram size={24} className="text-white" />
                </a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=samuelxanda752@gmail.com" target="_blank" aria-label="Send email" onClick={() => trackEvent('contact_link_click', { platform: 'email' })} className="p-4 bg-white/10 rounded-full hover:bg-primary hover:scale-110 transition-all duration-300 group backdrop-blur-sm border border-white/5">
                    <Mail size={24} className="text-white" />
                </a>
            </div>
            
            <div className="text-gray-500 text-sm md:text-right">
                <p>&copy; {new Date().getFullYear()} Samuel Xanda.</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;