'use client';

import React from 'react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
} from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiNextdotjs, SiFirebase, SiExpress } from 'react-icons/si';
import { EditorialMark } from '@/components/layout/navbar';

const skillCategories = [
  {
    index: '01',
    title: 'Frontend Engineering',
    summary:
      'Crafting accessible, responsive, high-speed interfaces with modern component architectures and utility-first styling.',
    skills: [
      { name: 'React.js', icon: <FaReact className="text-[#111311]" /> },
      { name: 'Next.js', icon: <SiNextdotjs className="text-[#111311]" /> },
      { name: 'JavaScript', icon: <FaJs className="text-[#111311]" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#111311]" /> },
      { name: 'HTML5', icon: <FaHtml5 className="text-[#111311]" /> },
      { name: 'CSS3', icon: <FaCss3Alt className="text-[#111311]" /> },
    ],
  },
  {
    index: '02',
    title: 'Backend & Databases',
    summary:
      'Designing REST APIs, authentication layers, and scalable NoSQL data models built for reliability and speed.',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs className="text-[#111311]" /> },
      { name: 'Express.js', icon: <SiExpress className="text-[#111311]" /> },
      { name: 'MongoDB', icon: <SiMongodb className="text-[#111311]" /> },
      { name: 'Firebase', icon: <SiFirebase className="text-[#111311]" /> },
    ],
  },
  {
    index: '03',
    title: 'DevOps & Version Control',
    summary:
      'Managing source workflows, containerized environments, and automated CI/CD releases across cloud platforms.',
    skills: [
      { name: 'Git', icon: <FaGitAlt className="text-[#111311]" /> },
      { name: 'GitHub', icon: <FaGithub className="text-[#111311]" /> },
      { name: 'Docker', icon: <FaDocker className="text-[#111311]" /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#BFC4D1] text-[#0E110E] border-b border-[#0E110E]/15 pt-16 sm:pt-24 pb-10 sm:pb-14 px-4 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between border-b border-[#0E110E]/20 pb-4 mb-10">
          <div className="flex items-center gap-3 font-mono-label text-xs uppercase tracking-[0.2em] text-[#2c312e]">
            <EditorialMark className="w-4 h-4 text-[#0E110E]" />
            <span>03 // Technical Capabilities</span>
          </div>
          <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#2c312e]">
            3 Core Pillars
          </span>
        </div>

        {/* 3-Column Editorial Grid (matches slate reference slide) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.index}
              className="flex flex-col justify-between border border-[#0E110E]/20 bg-[#C9CED9] p-6 editorial-card"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#0E110E]/15 pb-3 mb-4">
                  <h3 className="font-semibold text-base sm:text-lg tracking-tight text-[#0E110E]">
                    {category.title}
                  </h3>
                  <span className="font-mono-label text-xs text-[#3b403c]">
                    /{category.index}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#2d322f] leading-relaxed mb-6">
                  {category.summary}
                </p>

                {/* Skill Chips */}
                <div className="grid grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 border border-[#0E110E]/15 bg-[#E9E4DB]/60 px-3 py-2.5 hover:bg-[#0E110E] hover:text-[#E9E4DB] group transition-colors"
                    >
                      <span className="text-lg group-hover:[&>svg]:text-[#E9E4DB] transition-colors">
                        {skill.icon}
                      </span>
                      <span className="text-xs font-medium tracking-tight">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Giant Condensed Anchor Title (mirrors "OUR TEAM" on slate slide) */}
        <div className="mt-14 sm:mt-20 pt-6 border-t border-[#0E110E]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-[17vw] sm:text-[11vw] lg:text-[8.5rem] leading-[0.84] text-[#0E110E] select-none">
            OUR STACK
          </h2>
          <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#2d322f] pb-2 max-w-xs">
            Production-tested tools for full-stack web engineering &amp; automated delivery.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
