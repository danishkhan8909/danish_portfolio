'use client';

import React from 'react';
import { EditorialMark } from '@/components/layout/navbar';

const stats = [
  { value: '10+', label: 'Projects Completed' },
  { value: '6+', label: 'Months Experience' },
  { value: '12+', label: 'Tech Stack Skills' },
  { value: '100%', label: 'Commitment & Delivery' },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#0E110E] text-[#E9E4DB] border-b border-white/10 py-20 sm:py-28 px-4 sm:px-8 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-12">
          <div className="flex items-center gap-3 font-mono-label text-xs uppercase tracking-[0.2em] text-[#9BA39B]">
            <EditorialMark className="w-4 h-4 text-[#E9E4DB]" />
            <span>02 // About &amp; Philosophy</span>
          </div>
          <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#9BA39B]">
            Mumbai, IN
          </span>
        </div>

        {/* Stacked Giant Condensed Statement (matches dark reference slide) */}
        <div className="mb-14">
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-[-0.02em] uppercase">
            <span className="block text-[#E9E4DB]">WE BUILD FAST APPS.</span>
            <span className="block text-[#B8BEB8]">SPARK CREATIVITY.</span>
            <span className="block text-[#8C938D]">SHIP CLEAN SYSTEMS.</span>
            <span className="block text-[#E9E4DB]">AND MAKE AN IMPRESSION</span>
            <span className="block text-[#E9E4DB]">THAT LASTS.</span>
          </h2>
        </div>

        {/* Editorial Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-8 border-t border-white/15">
          {/* Left Bio Copy */}
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#9BA39B]">
              Who I Am
            </span>
            <p className="text-base sm:text-lg text-[#D5D1C8] leading-relaxed">
              Hello! I&apos;m <strong className="text-[#E9E4DB] font-semibold">Danish Khan</strong>,
              a passionate <strong className="text-[#E9E4DB] font-semibold">MERN Stack Developer</strong>{' '}
              and <strong className="text-[#E9E4DB] font-semibold">DevOps Engineer</strong>{' '}
              dedicated to building modern web applications that are highly functional, blazing fast,
              and visually engaging.
            </p>
            <p className="text-base sm:text-lg text-[#9BA39B] leading-relaxed">
              I specialize in crafting pixel-perfect responsive layouts with{' '}
              <span className="text-[#E9E4DB]">Next.js / React</span> and engineering reliable
              backend architectures with{' '}
              <span className="text-[#E9E4DB]">Node.js, Express, and MongoDB</span>. Beyond code, I
              configure automated deployment pipelines and Docker containers for smooth,
              production-ready operations.
            </p>

            {/* Stats Row */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="border border-white/15 bg-white/[0.02] p-4 hover:border-white/35 transition-colors"
                >
                  <div className="font-display text-3xl sm:text-4xl text-[#E9E4DB]">
                    {stat.value}
                  </div>
                  <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#9BA39B] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Photo & Caption Card */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <div className="border border-white/15 bg-[#151915] p-3">
              <div className="overflow-hidden aspect-[4/3] bg-[#0a0c0a]">
                <img
                  src="/danish.jpeg"
                  alt="Danish Khan Profile"
                  className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                />
              </div>
              <div className="pt-3 flex items-center justify-between font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#9BA39B]">
                <span>Danish Khan</span>
                <span>Full-Stack // DevOps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
