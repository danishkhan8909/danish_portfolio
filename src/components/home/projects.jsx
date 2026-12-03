'use client';

import React, { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { EditorialMark } from '@/components/layout/navbar';

const ExternalLinkIcon = () => (
  <svg
    stroke="currentColor"
    fill="none"
    strokeWidth="2"
    viewBox="0 0 24 24"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const projectsData = [
  {
    index: '01',
    title: 'Weather App',
    description:
      'A full-stack MERN application delivering real-time weather forecasts through a clean, dynamic, and responsive interface powered by live weather APIs.',
    category: 'MERN Stack',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Weather API', 'Tailwind CSS'],
    github: 'https://github.com/danishkhan8909/weather-app',
    live: 'https://danish-weather-app.vercel.app',
  },
  {
    index: '02',
    title: 'Employee Tracking System',
    description:
      'A complete MERN Stack workforce management platform for organizing employees, tracking tasks, monitoring progress, and improving workflow efficiency.',
    category: 'MERN Stack',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Tailwind CSS'],
    github: 'https://github.com/danishkhan8909/employee-tracking-system',
    live: 'https://danish-employee-tracker.vercel.app',
  },
  {
    index: '03',
    title: 'Todo App',
    description:
      'A full-stack task management system enabling users to create, update, delete, and organize daily workflows backed by persistent database storage.',
    category: 'MERN Stack',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Tailwind CSS'],
    github: 'https://github.com/danishkhan8909/todo-app',
    live: 'https://danish-todo-app.vercel.app',
  },
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'MERN Stack'];

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="bg-[#E9E4DB] text-[#111311] border-b border-[#111311]/15 py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between border-b border-[#111311]/20 pb-4 mb-10">
          <div className="flex items-center gap-3 font-mono-label text-xs uppercase tracking-[0.2em] text-[#555955]">
            <EditorialMark className="w-4 h-4 text-[#111311]" />
            <span>04 // Selected Projects</span>
          </div>
          <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#555955]">
            {filteredProjects.length} Case Studies
          </span>
        </div>

        {/* Heading + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.88] text-[#111311]">
              SELECTED WORK
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#444844] max-w-xl">
              Full-stack web applications built with clean architecture, database persistence, and responsive UI systems.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 font-mono-label text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#111311] text-[#E9E4DB] border-[#111311]'
                    : 'bg-transparent text-[#111311] border-[#111311]/25 hover:border-[#111311]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.index}
              className="flex flex-col h-full border border-[#111311]/20 bg-[#F2EFE9] editorial-card group"
            >
              {/* Dark Editorial Header Block */}
              <div className="bg-[#0E110E] text-[#E9E4DB] p-6 border-b border-[#111311]/20 flex flex-col justify-between min-h-[150px]">
                <div className="flex items-center justify-between font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#9BA39B]">
                  <span>Project // {project.index}</span>
                  <span className="border border-white/20 px-2 py-0.5 text-[#E9E4DB]">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl leading-[0.95] text-[#E9E4DB] mt-6">
                  {project.title}
                </h3>
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-grow p-6">
                <p className="text-sm text-[#383B38] leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-label text-[11px] uppercase tracking-wider bg-[#E3DDD2] text-[#111311] px-2.5 py-1 border border-[#111311]/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="mt-6 pt-4 border-t border-[#111311]/15 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-[#111311]/30 text-[#111311] hover:bg-[#111311] hover:text-[#E9E4DB] font-mono-label text-[11px] uppercase tracking-[0.14em] transition-colors"
                  >
                    <FaGithub className="text-sm" /> Source
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#111311] text-[#E9E4DB] hover:bg-[#2a2e2a] font-mono-label text-[11px] uppercase tracking-[0.14em] transition-colors"
                  >
                    <ExternalLinkIcon /> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
