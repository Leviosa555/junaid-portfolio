'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { staggeredChildrenAnimation, fadeInOnScroll } from '@/components/utils/animations';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    // Fade in section heading
    const heading = contentRef.current.querySelector('h2');
    fadeInOnScroll(heading, {
      duration: 0.8,
      ease: 'power2.out',
      start: 'top 80%',
    });

    // Stagger text paragraphs
    const paragraphs = contentRef.current.querySelectorAll('.about-text');
    staggeredChildrenAnimation(contentRef.current, {
      duration: 0.6,
      stagger: 0.2,
      delay: 0.2,
      ease: 'power2.out',
      start: 'top 75%',
      fromProps: { opacity: 0, y: 30 },
    });

    // Animate skills badges
    const badges = contentRef.current.querySelectorAll('.skill-badge');
    gsap.from(badges, {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top 60%',
        markers: false,
      },
    });
  }, []);

  const disciplines = [
    {
      title: 'Full-Stack Development',
      icon: '💻',
      description: 'Building scalable web applications with React, Node.js, and modern frameworks.',
    },
    {
      title: 'Data Analytics',
      icon: '📊',
      description: 'Analyzing complex datasets to derive meaningful insights and drive decisions.',
    },
    {
      title: 'Cybersecurity',
      icon: '🔒',
      description: 'Securing systems, identifying vulnerabilities, and protecting digital assets.',
    },
    {
      title: 'AI & Machine Learning',
      icon: '🤖',
      description: 'Leveraging AI/ML to solve problems and automate intelligent solutions.',
    },
  ];

  return (
    <section
      id="about"
      ref={aboutRef}
      className="relative min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 bg-dark-950"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
            About <span className="text-primary-500">My Journey</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-transparent rounded-full" />
        </div>

        {/* Content */}
        <div ref={contentRef} className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div className="space-y-6">
            <p className="about-text text-gray-300 text-lg leading-relaxed">
              I'm a passionate <span className="text-primary-500 font-semibold">full-stack developer</span> with a
              multidisciplinary approach to technology. My journey spans across various domains, each contributing to
              my holistic understanding of digital solutions.
            </p>

            <p className="about-text text-gray-300 text-lg leading-relaxed">
              From crafting responsive user interfaces to architecting robust backend systems, I combine creativity
              with technical excellence. My expertise extends into data analysis, cybersecurity, and artificial
              intelligence—allowing me to build intelligent, secure, and scalable applications.
            </p>

            <p className="about-text text-gray-300 text-lg leading-relaxed">
              I believe in continuous learning and pushing boundaries. Every project is an opportunity to innovate and
              deliver exceptional value to users and stakeholders.
            </p>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center text-primary-500 hover:text-primary-400 font-semibold transition-colors duration-300"
              >
                Let's work together →
              </a>
            </div>
          </div>

          {/* Right - Disciplines Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {disciplines.map((discipline, index) => (
              <div
                key={index}
                className="skill-badge p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-primary-500/20 rounded-xl hover:border-primary-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10"
              >
                <div className="text-4xl mb-4">{discipline.icon}</div>
                <h3 className="text-xl font-display font-bold mb-2 text-primary-500">{discipline.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{discipline.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-16 border-t border-primary-500/20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { label: 'Projects Completed', value: '50+' },
              { label: 'Years Experience', value: '5+' },
              { label: 'Happy Clients', value: '30+' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-display font-bold text-primary-500 mb-2">{stat.value}</div>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
