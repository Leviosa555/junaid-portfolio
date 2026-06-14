'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { staggeredChildrenAnimation, hoverScaleEffect } from '@/components/utils/animations';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const skillsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Stagger skill cards on scroll
    const cards = containerRef.current.querySelectorAll('.skill-card');
    gsap.from(cards, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: skillsRef.current,
        start: 'top 70%',
        markers: false,
      },
    });

    // Add hover effects to cards
    cards.forEach((card) => {
      hoverScaleEffect(card, {
        scale: 1.05,
        duration: 0.4,
        ease: 'power2.out',
      });

      // Add shadow glow on hover
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          boxShadow: '0 0 30px rgba(255, 68, 68, 0.3)',
          duration: 0.3,
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          boxShadow: '0 0 0px rgba(255, 68, 68, 0)',
          duration: 0.3,
        });
      });
    });
  }, []);

  const skillCategories = [
    {
      title: 'Frontend',
      icon: '🎨',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
      color: 'from-blue-500/20 to-blue-600/20',
      borderColor: 'border-blue-500/30',
    },
    {
      title: 'Backend',
      icon: '⚙️',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
      color: 'from-green-500/20 to-green-600/20',
      borderColor: 'border-green-500/30',
    },
    {
      title: 'Data & Analytics',
      icon: '📊',
      skills: ['Python', 'Pandas', 'Jupyter', 'Data Visualization', 'SQL', 'Analytics'],
      color: 'from-yellow-500/20 to-yellow-600/20',
      borderColor: 'border-yellow-500/30',
    },
    {
      title: 'Cybersecurity',
      icon: '🔒',
      skills: ['Security Testing', 'Network Security', 'Encryption', 'Threat Analysis', 'OWASP', 'Pentesting'],
      color: 'from-red-500/20 to-red-600/20',
      borderColor: 'border-red-500/30',
    },
    {
      title: 'AI & ML',
      icon: '🤖',
      skills: ['TensorFlow', 'PyTorch', 'scikit-learn', 'NLP', 'Computer Vision', 'Deep Learning'],
      color: 'from-purple-500/20 to-purple-600/20',
      borderColor: 'border-purple-500/30',
    },
    {
      title: 'Tools & DevOps',
      icon: '🛠️',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Linux', 'Webpack'],
      color: 'from-indigo-500/20 to-indigo-600/20',
      borderColor: 'border-indigo-500/30',
    },
  ];

  return (
    <section
      id="skills"
      ref={skillsRef}
      className="relative min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 bg-dark-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
            Technical <span className="text-primary-500">Expertise</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            A diverse skill set spanning multiple disciplines to build comprehensive solutions.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-transparent rounded-full mt-4" />
        </div>

        {/* Skills Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`skill-card group p-8 rounded-2xl border transition-all duration-300
                bg-gradient-to-br ${category.color} ${category.borderColor}
                hover:border-primary-500/60 backdrop-blur-sm`}
            >
              {/* Header */}
              <div className="mb-6">
                <div className="text-5xl mb-3">{category.icon}</div>
                <h3 className="text-2xl font-display font-bold text-primary-500">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center text-gray-300 group-hover:text-white transition-colors duration-300"
                  >
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
                    {skill}
                  </div>
                ))}
              </div>

              {/* Card Border Animation */}
              <div className="absolute inset-0 rounded-2xl border border-primary-500/0 group-hover:border-primary-500/30 transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Proficiency Section */}
        <div className="mt-20 pt-16 border-t border-primary-500/20">
          <h3 className="text-2xl font-display font-bold mb-8">Core Proficiencies</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Full-Stack Development', level: 95 },
              { label: 'Frontend Development', level: 98 },
              { label: 'Backend Development', level: 92 },
              { label: 'Data & AI', level: 88 },
            ].map((proficiency, index) => (
              <div key={index} className="group">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-gray-300 font-medium">{proficiency.label}</label>
                  <span className="text-primary-500 font-bold">{proficiency.level}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-primary-400 h-full rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:shadow-primary-500/50"
                    style={{
                      width: `${proficiency.level}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
