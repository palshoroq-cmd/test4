import React from 'react';
import Reveal from './Reveal';

interface SectionHeaderProps {
  badge: string;
  title: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ badge, title }) => (
  <Reveal className="text-center mb-16">
    <span className="inline-block px-5 py-1.5 bg-[#E6F0FA] text-[#2968A8] text-[0.82rem] font-semibold rounded-full mb-4 tracking-wide uppercase">
      {badge}
    </span>
    <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold text-[#1A2B3D] mb-4 tracking-tight leading-tight">
      {title}
    </h2>
    <div className="flex items-center justify-center gap-2">
      <span className="w-2 h-2 rounded-full bg-[#2968A8] opacity-30" />
      <span className="w-[50px] h-1 bg-gradient-to-r from-[#2968A8] to-[#4A8ACF] rounded" />
      <span className="w-2 h-2 rounded-full bg-[#2968A8] opacity-30" />
    </div>
  </Reveal>
);

export default SectionHeader;
