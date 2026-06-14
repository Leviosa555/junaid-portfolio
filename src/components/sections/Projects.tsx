'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ExternalLink, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const projectsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll('.project-card');

    cards.forEach((card, index) => {
      // Entrance animation - alternate left/right
      const fromSide = index % 2 === 0 ? -100 : 100;

      gsap.from(card, {
        opacity: 0,
        x: fromSide,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          markers: false,
        },
      });

      // Hover effects
      card.addEventListener('mouseenter', () => {
        // Scale up
        gsap.to(card, {
          scale: 1.02,
          duration: 0.3,
          ease: 'power2.out',
        });

        // Image zoom
        const img = card.querySelector('.project-image');
        if (img) {
          gsap.to(img, {
            scale: 1.1,
            duration: 0.5,
            ease: 'power2.out',
          });
        }

        // Overlay fade
        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
          gsap.to(overlay, {
            opacity: 1,
            duration: 0.3,
          });
        }
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        });

        const img = card.querySelector('.project-image');
        if (img) {
          gsap.to(img, {
            scale: 1,
            duration: 0.5,
            ease: 'power2.out',
          });
        }

        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.3,
          });
        }
      });
    });
  }, []);

  const projects = [
    {
      id: 1,
      title: 'AI-Powered Analytics Dashboard',
      description: 'Real-time data visualization platform with machine learning predictions and anomaly detection.',
      technologies: ['Next.js', 'Python', 'TensorFlow', 'PostgreSQL', 'D3.js'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      liveLink: '#',
      githubLink: '#',
      category: 'Full-Stack & AI',
    },
    {
      id: 2,
      title: 'Cybersecurity Threat Detection',
      description: 'Network monitoring tool that identifies and alerts on security threats using ML algorithms.',
      technologies: ['Python', 'scikit-learn', 'Flask', 'React', 'Kafka'],
      image: 'https://images.unsplash.com/photo-1563986768609-322ea3081888?w=600&h=400&fit=crop',
      liveLink: '#',
      githubLink: '#',
      category: 'Security',
    },
    {
      id: 3,
      title: 'Data Analytics Platform',
      description: 'Comprehensive analytics tool for processing and visualizing large datasets with advanced filtering.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Pandas', 'Chart.js'],
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db7d?w=600&h=400&fit=crop',
      liveLink: '#',
      githubLink: '#',
      category: 'Data Analytics',
    },
    {
      id: 4,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and analytics.',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'GraphQL'],
      image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=600&h=400&fit=crop',
      liveLink: '#',
      githubLink: '#',
      category: 'Full-Stack',
    },
  ];

  return (
    <section
      id="projects"
      ref={projectsRef}
      className="relative min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 bg-dark-950"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
            Featured <span className="text-primary-500">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            A selection of my recent work showcasing diverse technical expertise and problem-solving abilities.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-transparent rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group rounded-2xl overflow-hidden border border-gray-800 bg-gray-900/50 hover:border-primary-500/50 transition-all duration-300 cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-0 flex items-end justify-center pb-6">
                  <div className="flex gap-4">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full transition-all duration-300"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full transition-all duration-300"
                      aria-label="GitHub Repository"
                    >
                      <Code size={20} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                {/* Category Badge */}
                <div className="inline-block mb-3">
                  <span className="text-xs font-semibold text-primary-500 bg-primary-500/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-display font-bold mb-3 text-white group-hover:text-primary-500 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full hover:bg-primary-500/20 hover:text-primary-400 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <a
            href="#"
            className="inline-flex items-center bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/50"
          >
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  );
}
