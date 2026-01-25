
import React from 'react';
import { PROCESS_STEPS } from '../constants';

export const ProcessSection: React.FC = () => {
  return (
    <div className="w-full py-24 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-4">
        <h3 className="text-center text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-600 mb-20">Project Lifecycle</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="text-[10px] font-bold text-blue-500 mb-4 tracking-[0.2em]">
                  PHASE 0{idx + 1}
                </div>
                <h4 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-blue-400 transition-colors">
                  {step.title}
                </h4>
                <p className="text-sm text-zinc-500 font-medium leading-relaxed">
                  {step.description}
                </p>
              </div>
              {idx < PROCESS_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-[1px] bg-white/5 -ml-8 -z-10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
