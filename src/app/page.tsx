'use client';

import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-dark-950 border-t border-primary-500/10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © 2024 Junaid. All rights reserved. Built with <span className="text-primary-500">React</span>, <span className="text-primary-500">Next.js</span>, and <span className="text-primary-500">GSAP</span>.
          </p>
        </div>
      </footer>
    </>
  );
}
