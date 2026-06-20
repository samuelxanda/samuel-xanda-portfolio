import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Code, Users } from 'lucide-react';

const About: React.FC = () => {
  const roles = [
    {
      icon: <Users size={24} />,
      title: "Founder",
      desc: "Leading Youth Innovators Hub",
      color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
    },
    {
      icon: <PenTool size={24} />,
      title: "Designer",
      desc: "Crafting intuitive UI/UX",
      color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
    },
    {
      icon: <Code size={24} />,
      title: "Developer",
      desc: "Building scalable web solutions",
      color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
    }
  ];

  return (
    <section className="min-h-[100dvh] w-full flex items-center justify-center py-20 px-6 bg-white dark:bg-dark-bg transition-colors duration-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-primary font-bold uppercase tracking-wider mb-2">About Me</h3>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-secondary dark:text-white mb-6">
            Turning Ideas into Real-World Impact
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
            I’m a product-focused designer and developer. I lead Youth Innovators Hub, helping young innovators build real-world projects. I focus on UI/UX design and web development, creating practical, user-friendly solutions that bridge the gap between complex technology and human needs.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            Whether leading a team or pushing pixels, my goal is always the same: empower users through exceptional digital experiences.
          </p>
        </motion.div>

        {/* Right Timeline/Icons */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative pl-8 md:pl-16"
        >
          {/* Vertical Timeline Line */}
          <div aria-hidden="true" className="absolute left-8 md:left-16 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 -z-10 transform -translate-x-1/2"></div>

          <div className="space-y-12">
            {roles.map((role, index) => (
              <div key={index} className="flex items-center gap-6 group">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 z-10 ${role.color} shadow-sm group-hover:scale-110 transition-transform duration-300 ring-4 ring-white dark:ring-dark-bg`}>
                  {role.icon}
                </div>
                <div className="bg-neutral dark:bg-dark-card p-5 rounded-xl shadow-sm w-full group-hover:shadow-md transition-all border border-transparent dark:border-white/5">
                  <h4 className="font-bold text-secondary dark:text-white text-lg">{role.title}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{role.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;