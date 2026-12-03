'use client';

import About from '@/components/home/about';
import Contact from '@/components/home/contact';
import Hero from '@/components/home/hero';
import Skills from '@/components/home/skills';
import Projects from '@/components/home/projects';
import Navbar from '@/components/layout/navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-white/15 bg-[#0E110E] py-8 text-[#9BA39B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-label text-xs uppercase tracking-[0.16em]">
          <p>© {new Date().getFullYear()} Danish Khan. All rights reserved.</p>
          <p className="text-[#686e68]">Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
