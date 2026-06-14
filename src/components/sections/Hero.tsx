'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { textRevealAnimation } from '@/components/utils/animations';
import { ArrowRight, Code, Globe, Mail } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    // Animate hero title with text reveal
    const heading = contentRef.current.querySelector('h1');
    const subtitle = contentRef.current.querySelector('.subtitle');
    const description = contentRef.current.querySelector('.description');
    const buttons = contentRef.current.querySelectorAll('.cta-button');

    const tl = gsap.timeline();

    // Title reveal
    if (heading) {
      tl.from(
        heading,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power2.out',
        },
        0
      );
    }

    // Subtitle
    if (subtitle) {
      tl.from(
        subtitle,
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: 'power2.out',
        },
        0.3
      );
    }

    // Description
    if (description) {
      tl.from(
        description,
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: 'power2.out',
        },
        0.5
      );
    }

    // Buttons
    if (buttons.length) {
      tl.from(
        buttons,
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
        },
        0.7
      );
    }

    // Social icons
    const socials = contentRef.current.querySelectorAll('.social-icon');
    if (socials.length) {
      tl.from(
        socials,
        {
          opacity: 0,
          scale: 0.8,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)',
        },
        0.9
      );
    }
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-b from-dark-950 via-dark-950 to-dark-900"
    >
      {/* Spline 3D Background - Placeholder */}
      <div className="absolute inset-0 w-full h-full -z-10 bg-gradient-to-b from-dark-900 via-dark-950 to-dark-900">
        {/* Replace with your Spline scene - uncomment below and add your scene URL */}
        {/* <Spline scene="https://prod.spline.design/YOUR-SCENE-ID/scene.splinecode" /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-primary-500/5" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Main Heading */}
          <div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-900 leading-tight mb-4 overflow-hidden">
              Building <span className="text-primary-500">Modern Digital</span> Solutions with Code & AI
            </h1>
            <p className="subtitle text-lg sm:text-xl text-gray-400 leading-relaxed max-w-2xl">
              Full-Stack Developer | Data Analyst | Cybersecurity Expert | AI Engineer
            </p>
          </div>

          {/* Description */}
          <p className="description text-gray-300 max-w-2xl leading-relaxed text-base sm:text-lg">
            Combining full-stack development, artificial intelligence, and cloud technologies to create
            scalable and impactful digital experiences. Visionary approach to solving complex problems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#projects"
              className="cta-button inline-flex items-center justify-center bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/50 hover:translate-y-[-2px]"
            >
              View My Work <ArrowRight size={20} className="ml-2" />
            </a>
            <a
              href="#contact"
              className="cta-button inline-flex items-center justify-center border-2 border-primary-500 text-primary-500 hover:bg-primary-500/10 px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 pt-8">
            <span className="text-gray-500 text-sm">Follow</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon p-3 bg-gray-800/50 hover:bg-primary-500 text-gray-300 hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              aria-label="GitHub"
            >
              <Code size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon p-3 bg-gray-800/50 hover:bg-primary-500 text-gray-300 hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Globe size={20} />
            </a>
            <a
              href="mailto:contact@example.com"
              className="social-icon p-3 bg-gray-800/50 hover:bg-primary-500 text-gray-300 hover:text-white rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce text-primary-500">
          <svg
            className="w-6 h-6 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
