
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
    <div className={`flex flex-col h-full p-8 md:p-12 bg-[#121212] border transition-all duration-500 relative group overflow-hidden ${
      tier.isPopular 
        ? 'border-blue-500/40 ring-1 ring-blue-500/10' 
        : 'border-white/5 hover:border-white/20'
    }`} role="article" aria-label={`${tier.name} service tier`}>
      {/* Subtle Gradient Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {tier.isPopular && (
        <div className="absolute top-0 right-0 bg-blue-500 text-white text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 z-10">
          Popular
        </div>
      )}
      
      <div className="relative z-10 mb-10">
        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{tier.name}</h3>
        <p className="text-[10px] text-zinc-500 font-bold leading-relaxed uppercase tracking-[0.2em]">
          {tier.description}
        </p>
      </div>

      <div className="relative z-10 mb-12">
        <div className="flex items-baseline gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">
            {isMonthly ? 'From' : 'Start'}
          </span>
          <span className="text-4xl font-bold text-white tracking-tighter">{tier.price}</span>
          {tier.priceNote && <span className="text-zinc-600 text-sm font-medium tracking-tight">{tier.priceNote}</span>}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            {tier.timeline}
          </span>
        </div>
      </div>

      <div className="relative z-10 mb-12 flex-grow">
        <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-600 mb-8 pb-4 border-b border-white/5">
          Deliverables
        </h4>
        <ul className="space-y-5">
          {tier.deliverables.map((item, idx) => (
            <li key={idx} className="flex items-start text-[14px] text-zinc-400 font-medium leading-relaxed group-hover:text-zinc-300 transition-colors">
              <span className="mr-4 text-zinc-700 font-light">—</span>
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
            : 'bg-white text-black hover:bg-zinc-200'
        } flex items-center justify-center text-center`}
        style={{ textDecoration: 'none' }}
      >
        {tier.ctaText}
      </a>
    </div>
  );
};
