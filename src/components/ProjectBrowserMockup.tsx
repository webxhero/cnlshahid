import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ProjectBrowserMockupProps {
  title: string;
  displayUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  category?: string;
  tag?: string;
  metricsBadge?: string;
  pageSpeed?: number;
  onClick?: () => void;
  ctaText?: string;
}

export const ProjectBrowserMockup: React.FC<ProjectBrowserMockupProps> = ({
  title,
  displayUrl = '',
  liveUrl,
<<<<<<< HEAD
=======
  imageUrl,
>>>>>>> cde447b (Update portfolio project)
  category,
  tag,
  onClick,
  ctaText = 'Preview Project ↗'
}) => {
  // Clean domain URL for right side top bar
  const domain = displayUrl || (liveUrl ? liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'project-demo.com');

  // Glassmorphic tag badge (e.g., FIGMA TO CODE or CMS & NO-CODE)
  const badgeText = tag || (
    title.toLowerCase().includes('figma') ? 'FIGMA TO CODE' :
    title.toLowerCase().includes('lms') || title.toLowerCase().includes('cams') ? 'LMS & EDUCATION' :
    title.toLowerCase().includes('handyman') || title.toLowerCase().includes('home') ? 'LOCAL SERVICE CMS' :
    title.toLowerCase().includes('woo') || title.toLowerCase().includes('e-commerce') ? 'E-COMMERCE BUILD' :
    'CMS & NO-CODE'
  );

  // Category sublabel in accent green
  const categorySublabel = category || (
    title.toLowerCase().includes('figma') ? 'FIGMA TO WORDPRESS & ELEMENTOR' :
    'WORDPRESS & NO-CODE ARCHITECTURE'
  );

  return (
    <div
      onClick={onClick}
<<<<<<< HEAD
      className="group/card-header relative w-full h-44 sm:h-48 rounded-[14px] overflow-hidden p-5 flex flex-col justify-between cursor-pointer transition-all duration-400 ease-out select-none border border-white/10 hover:border-[#a2ba92]/40"
=======
      className="group/card-header relative isolate w-full aspect-video min-h-[180px] max-h-[340px] rounded-[14px] overflow-hidden p-5 sm:p-6 flex flex-col justify-between cursor-pointer transition-all duration-400 ease-out select-none border border-white/10 hover:border-[#a2ba92]/40"
>>>>>>> cde447b (Update portfolio project)
      style={{
        background: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)',
      }}
    >
<<<<<<< HEAD
      {/* 1. CSS Radial Grid Texture Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
=======
      {/* Optional 16:9 project screenshot. Use a 1920x1080 source for best results. */}
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={`${title} website preview`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover/card-header:scale-[1.03]"
        />
      ) : null}

      {/* Contrast layer keeps the project labels readable over bright screenshots. */}
      <div
        className={`absolute inset-0 z-[1] pointer-events-none ${
          imageUrl
            ? 'bg-gradient-to-b from-black/55 via-black/10 to-black/75'
            : 'bg-transparent'
        }`}
      />

      {/* 1. CSS Radial Grid Texture Overlay */}
      <div
        className={`absolute inset-0 z-[2] pointer-events-none ${imageUrl ? 'opacity-[0.08]' : 'opacity-25'}`}
>>>>>>> cde447b (Update portfolio project)
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* 2. Ambient Top-Left Accent Radial Glow */}
      <div
<<<<<<< HEAD
        className="absolute -top-12 -left-12 w-48 h-48 rounded-full pointer-events-none transition-opacity duration-400 opacity-70 group-hover/card-header:opacity-100"
=======
        className="absolute z-[3] -top-12 -left-12 w-48 h-48 rounded-full pointer-events-none transition-opacity duration-400 opacity-70 group-hover/card-header:opacity-100"
>>>>>>> cde447b (Update portfolio project)
        style={{
          background: 'radial-gradient(circle, rgba(162, 186, 146, 0.16) 0%, transparent 70%)',
        }}
      />

      {/* 3. Top Bar Layout */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        {/* Left: Glassmorphic Tag Badge */}
        <span
          className="inline-block px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-[1px] text-zinc-200 border border-white/10 shrink-0"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {badgeText}
        </span>

        {/* Right: Clean Monospace Domain URL */}
        <span className="text-[11px] font-mono text-[#9b9b9b] truncate max-w-[150px] sm:max-w-[200px] text-right shrink-0">
          {domain}
        </span>
      </div>

      {/* 4. Bottom Area Layout */}
      <div className="relative z-10 space-y-1 mt-auto">
        {/* Category Sub-Label in Accent Green */}
        <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-[#a2ba92]">
          {categorySublabel}
        </span>

        {/* Main Project Name in Crisp Bold White */}
        <h4 className="text-base sm:text-lg font-bold text-[#f4f4f4] tracking-tight line-clamp-1 group-hover/card-header:text-white transition-colors">
          {title}
        </h4>
      </div>

      {/* 5. Glassmorphism Hover Overlay & Accent CTA Pill */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[4px] opacity-0 group-hover/card-header:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 z-20">
        <span className="px-5 py-2.5 rounded-full bg-[#a2ba92] text-black font-extrabold text-xs tracking-wider uppercase shadow-xl flex items-center gap-1.5 transform translate-y-2 group-hover/card-header:translate-y-0 transition-transform duration-300 accent-glow">
          <span>{ctaText}</span>
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
};

