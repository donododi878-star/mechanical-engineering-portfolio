import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  label,
  title,
  subtitle,
}) => {
  return (
    <Reveal className="max-w-3xl mb-12 md:mb-14">
      <div className="inline-flex items-center gap-3 mb-3.5">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 font-mono text-xs font-semibold tracking-widest uppercase text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22D3EE]" />
          {number} // {label}
        </span>
        <span
          className="h-px w-12 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
          aria-hidden="true"
        />
      </div>

      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-300/90 leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};
