'use client';

import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload, FaArrowRight } from 'react-icons/fa';
import { EditorialMark } from '@/components/layout/navbar';

const Hero = () => {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative bg-[#E9E4DB] text-[#111311] border-b border-[#111311]/15 overflow-hidden"
    >
      {/* Top thin architectural bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-6 pb-2 flex items-center justify-between text-xs font-mono-label uppercase tracking-[0.2em] text-[#555955]">
        <div className="flex items-center gap-3">
          <EditorialMark className="w-5 h-5 text-[#111311]" />
          <span>Edition 2026</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
          <span className="text-[#111311] font-medium">Available for Work</span>
        </div>
      </div>

      {/* Main Editorial Canvas */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-4 pb-12 sm:pb-16 relative">
        {/* Vertical Rotated Side Signature (matches reference slide) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center gap-3 absolute left-8 bottom-16 origin-bottom-left -rotate-90 text-xs font-mono-label tracking-[0.22em] uppercase text-[#555955] whitespace-nowrap"
        >
          <span>By: Danish Khan</span>
          <span className="w-8 h-px bg-[#111311]/30" />
          <span>Mumbai, India</span>
        </div>

        <div className="lg:pl-12">
          {/* Giant Condensed Title */}
          <h1
            id="hero-title"
            className="font-display text-[21vw] sm:text-[17.5vw] lg:text-[11.5rem] xl:text-[13rem] leading-[0.84] tracking-[-0.025em] text-[#111311] select-none"
          >
            PORTFOLIO
          </h1>

          {/* Subtitle immediately beneath giant heading */}
          <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#111311]/20 pb-6">
            <p className="text-base sm:text-xl font-medium tracking-tight text-[#111311]">
              Full-Stack MERN Developer &amp; DevOps Engineer
            </p>
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#555955]">
              Next.js • React • Node.js • Docker
            </p>
          </div>

          {/* Lower Editorial Split Spread (Image + Studio Name + Copy) */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left/Center Editorial Visual + Name Lockup */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
              <div className="sm:col-span-6 relative bg-[#0E110E] overflow-hidden border border-[#111311]/20 group">
                <img
                  src="/danish.jpeg"
                  alt="Danish Khan"
                  className="w-full h-72 sm:h-80 object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#E9E4DB] text-[#111311] font-mono-label text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
                  01 / Profile
                </div>
              </div>

              <div className="sm:col-span-6 flex flex-col justify-between h-full py-1">
                <div>
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#555955]">
                    Identity
                  </span>
                  <div className="font-display text-5xl sm:text-6xl leading-[0.88] text-[#111311] mt-2">
                    DANISH
                    <br />
                    KHAN
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#111311]/15">
                  <p className="text-xs sm:text-sm text-[#383B38] leading-relaxed">
                    Designing crisp, high-performance web products and automating reliable cloud
                    deployments with modern full-stack architectures.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Action & Metadata Column */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#111311]/20 pt-6 lg:pt-0 lg:pl-8">
              <div className="space-y-4">
                <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#555955]">
                  Core Focus
                </span>
                <p className="text-sm sm:text-base text-[#232623] leading-relaxed">
                  Specializing in scalable applications built with{' '}
                  <strong className="font-semibold text-[#111311]">Next.js</strong>,{' '}
                  <strong className="font-semibold text-[#111311]">React</strong>,{' '}
                  <strong className="font-semibold text-[#111311]">Node.js</strong>, and{' '}
                  <strong className="font-semibold text-[#111311]">Tailwind CSS</strong> — bridging
                  clean UI engineering with DevOps pipelines.
                </p>

                {/* Compact Credibility Strip */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="border border-[#111311]/15 p-3 bg-[#E3DDD2]">
                    <div className="font-display text-2xl text-[#111311]">6+ MOS</div>
                    <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#555955] mt-0.5">
                      Hands-on Exp
                    </div>
                  </div>
                  <div className="border border-[#111311]/15 p-3 bg-[#E3DDD2]">
                    <div className="font-display text-2xl text-[#111311]">10+</div>
                    <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#555955] mt-0.5">
                      Projects Shipped
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA & Social Row */}
              <div className="mt-8 space-y-4">
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 bg-[#111311] text-[#E9E4DB] px-5 py-3 text-xs font-mono-label uppercase tracking-[0.16em] hover:bg-[#2a2e2a] transition-colors"
                  >
                    Let&apos;s Connect <FaArrowRight className="text-[11px]" />
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center border border-[#111311] text-[#111311] px-5 py-3 text-xs font-mono-label uppercase tracking-[0.16em] hover:bg-[#111311] hover:text-[#E9E4DB] transition-colors"
                  >
                    View Work
                  </a>
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center justify-center gap-2 border border-[#111311]/30 text-[#111311] px-4 py-3 text-xs font-mono-label uppercase tracking-[0.16em] hover:border-[#111311] transition-colors"
                  >
                    <FaFileDownload className="text-xs" /> CV
                  </a>
                </div>

                <div className="flex items-center gap-5 pt-2 text-[#111311]">
                  <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#555955]">
                    Connect:
                  </span>
                  <a
                    href="https://github.com/danishkhan8909"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-60 transition-opacity text-lg"
                    aria-label="GitHub Profile"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-60 transition-opacity text-lg"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="mailto:khandanish909577@gmail.com"
                    className="hover:opacity-60 transition-opacity text-lg"
                    aria-label="Send Email"
                  >
                    <FaEnvelope />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
