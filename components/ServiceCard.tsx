
import React from 'react';
import { ServiceTier } from '../types';
import { trackEvent } from '../lib/tracker';

interface ServiceCardProps {
  tier: ServiceTier;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ tier }) => {
  const isMonthly = tier.timeline.toLowerCase().includes('monthly');

  const handleCtaClick = () => {
    trackEvent('tier_cta_click', { tierId: tier.id });
  };

  return (
    <div className={`flex flex-col h-full p-8 md:p-12 dark:bg-[#121212] bg-white border transition-all duration-500 relative group overflow-hidden ${
      tier.isPopular 
        ? 'border-blue-500/40 ring-1 ring-blue-500/10' 
        : 'dark:border-white/5 border-gray-200 dark:hover:border-white/20 hover:border-gray-300'
    }`} role="article" aria-label={`${tier.name} service tier`}>
      {/* Subtle Gradient Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {tier.isPopular && (
        <div className="absolute top-0 right-0 bg-blue-500 text-white text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 z-10">
          Popular
        </div>
      )}
      
      <div className="relative z-10 mb-10">
        <h3 className="text-2xl font-bold dark:text-white text-gray-900 mb-2 tracking-tight transition-colors duration-500">{tier.name}</h3>
        <p className="text-[10px] dark:text-zinc-500 text-gray-500 font-bold leading-relaxed uppercase tracking-[0.2em] transition-colors duration-500">
          {tier.description}
        </p>
      </div>

      <div className="relative z-10 mb-12">
        <div className="flex items-baseline gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest dark:text-zinc-600 text-gray-400 transition-colors duration-500">
            {isMonthly ? 'From' : 'Start'}
          </span>
          <span className="text-4xl font-bold dark:text-white text-gray-900 tracking-tighter transition-colors duration-500">{tier.price}</span>
          {tier.priceNote && <span className="dark:text-zinc-600 text-gray-400 text-sm font-medium tracking-tight transition-colors duration-500">{tier.priceNote}</span>}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] dark:text-zinc-400 text-gray-500 transition-colors duration-500">
            {tier.timeline}
          </span>
        </div>
      </div>

      <div className="relative z-10 mb-12 flex-grow">
        <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] dark:text-zinc-600 text-gray-400 mb-8 pb-4 border-b dark:border-white/5 border-gray-200 transition-colors duration-500">
          Deliverables
        </h4>
        <ul className="space-y-5">
          {tier.deliverables.map((item, idx) => (
            <li key={idx} className="flex items-start text-[14px] dark:text-zinc-400 text-gray-500 font-medium leading-relaxed dark:group-hover:text-zinc-300 group-hover:text-gray-700 transition-colors">
              <span className="mr-4 dark:text-zinc-700 text-gray-300 font-light transition-colors duration-500">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={`/start-project?tier=${tier.id}`}
        onClick={handleCtaClick}
        className={`relative z-10 w-full py-5 px-6 text-[11px] font-bold rounded-none transition-all duration-300 uppercase tracking-[0.3em] ${
          tier.isPopular 
            ? 'bg-blue-600 text-white hover:bg-blue-500' 
            : 'dark:bg-white bg-gray-900 dark:text-black text-white dark:hover:bg-zinc-200 hover:bg-gray-700'
        } flex items-center justify-center text-center`}
        style={{ textDecoration: 'none' }}
      >
        {tier.ctaText}
      </a>
    </div>
  );
};
