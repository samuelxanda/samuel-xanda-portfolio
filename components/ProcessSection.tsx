
import React from 'react';
import { PROCESS_STEPS } from '../constants';

export const ProcessSection: React.FC = () => {
  return (
    <div className="w-full py-24 border-t dark:border-white/5 border-gray-200 transition-colors duration-500">
      <div className="max-w-5xl mx-auto px-4">
        <h3 className="text-center text-[10px] font-bold uppercase tracking-[0.4em] dark:text-zinc-600 text-gray-400 mb-20 transition-colors duration-500">Project Lifecycle</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="text-[10px] font-bold text-blue-500 mb-4 tracking-[0.2em]">
                  PHASE 0{idx + 1}
                </div>
                <h4 className="text-xl font-bold dark:text-white text-gray-900 mb-3 tracking-tight dark:group-hover:text-blue-400 group-hover:text-blue-600 transition-colors">
                  {step.title}
                </h4>
                <p className="text-sm dark:text-zinc-500 text-gray-500 font-medium leading-relaxed transition-colors duration-500">
                  {step.description}
                </p>
              </div>
              {idx < PROCESS_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-[1px] dark:bg-white/5 bg-gray-200 -ml-8 -z-10 transition-colors duration-500"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
