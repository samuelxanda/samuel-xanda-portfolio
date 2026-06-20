import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section className="min-h-dvh w-full py-24 bg-neutral dark:bg-dark-bg px-6 transition-colors duration-500 relative">
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-secondary dark:text-white mb-4">Featured Projects</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            A selection of work ranging from community leadership platforms to complex dashboard interfaces.
          </p>
        </div>

        <div role="list" aria-label="Portfolio projects" className="contents">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-transparent dark:border-white/5"
            >
              {/* Image Section */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" loading="lazy" decoding="async"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-wider border border-white/20">
                    {project.category}
                    </span>
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-6 flex flex-col grow">
                <h3 className="text-xl font-bold text-secondary dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 grow">
                  {project.description}
                </p>

                {project.tags && (
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="mt-auto">
                    {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-full font-semibold shadow-md hover:bg-blue-600 hover:shadow-lg transition-all text-sm group-hover:translate-x-1">
                      View Project
                      <ExternalLink size={16} />
                    </a>
                    ) : (
                    <span className="inline-block px-6 py-2 bg-gray-200 dark:bg-white/10 text-gray-400 dark:text-gray-500 rounded-full font-semibold text-sm cursor-not-allowed">
                        Coming Soon
                    </span>
                    )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;