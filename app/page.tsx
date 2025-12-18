'use client';

import { ProjectCard } from './components/ProjectCard';

const projects = [
  {
    id: 1,
    title: 'SquaredSplit',
    subtitle: 'Collaborative Expense Management Platform (International Project)',
    description:
      'A collaborative expense management system designed for real‑time usage, data consistency, and scalable growth, with a strong emphasis on UX polish.',
    highlights: [
      'Built real‑time data synchronization enabling multiple users to view and update shared expenses instantly',
      'Designed event‑driven flows to maintain data consistency across users and sessions',
      'Implemented authentication and role‑based access control for secure collaboration',
      'Focused heavily on UI and interaction polish to make complex financial flows intuitive',
    ],
    demonstrates:
      'Distributed systems thinking, real‑time architecture, and the ability to balance backend correctness with high‑quality user experience.',
  },
  {
    id: 2,
    title: 'Goplaya',
    subtitle: 'Gaming Café Booking & Resource Allocation System',
    description:
      'A full‑stack booking platform that handles time‑based constraints, concurrent users, and operational complexity for gaming cafés.',
    highlights: [
      'Designed slot allocation logic to manage availability, overlaps, and booking conflicts',
      'Built backend systems capable of handling concurrent booking requests reliably',
      'Implemented conflict‑resolution mechanisms to ensure accurate reservations',
      'Deployed and managed cloud infrastructure to support scalability and reliability',
    ],
    demonstrates:
      'Strong understanding of scheduling problems, backend scalability, and real‑world infrastructure challenges.',
  },
  {
    id: 3,
    title: 'Proparent',
    subtitle: 'Mobile‑First, Data‑Driven Parent Engagement Application',
    description:
      'A mobile‑first application designed to drive real‑time engagement and deliver a smooth, responsive user experience for non‑technical users.',
    highlights: [
      'Built UI and UX using React and Ant Design with a strong focus on usability and accessibility',
      'Designed data pipelines to support real‑time updates and consistent client‑backend synchronization',
      'Optimized performance to ensure smooth interactions across devices',
      'Balanced rich UI with efficient data handling for a responsive mobile experience',
    ],
    demonstrates:
      'Edge‑aware thinking, client‑backend synchronization, and performance‑driven application design.',
  },
  {
    id: 4,
    title: 'Patch ID',
    subtitle: 'Secure Identity & Access Management System',
    description:
      'A backend‑first identity and access management system focused on security, correctness, and data integrity — designed as an intelligent system enforcing strict access boundaries.',
    highlights: [
      'Designed authentication flows with clear security boundaries and protected routes',
      'Implemented token handling and validation mechanisms for secure access control',
      'Ensured data integrity across identity and access operations',
      'Structured backend services with security as a first‑class concern',
    ],
    demonstrates:
      'Security‑first system design, correctness under constraints, and intelligent access control mechanisms.',
  },
  {
    id: 5,
    title: 'func(kode)',
    subtitle: 'Open‑Source JavaScript Project (Maintainer)',
    description:
      'An open‑source JavaScript project focused on reusable abstractions, clean APIs, and long‑term maintainability.',
    highlights: [
      'Designed and maintained reusable abstractions with stable, well‑documented APIs',
      'Actively maintained the project with long‑term ownership and versioned releases',
      'Collaborated with contributors through issues, pull requests, and code reviews',
      'Emphasized code quality, readability, and maintainable architecture',
    ],
    demonstrates:
      'Systems‑level thinking, API design maturity, collaboration, and long‑term engineering ownership.',
  },
];

const technicalFocusAreas = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'React Native', 'Ant Design'],
  },
  {
    category: 'Backend & Systems',
    items: ['Node.js', 'Express', 'REST APIs', 'Authentication & Authorization'],
  },
  {
    category: 'Data & Platforms',
    items: ['Supabase', 'Firebase', 'MongoDB'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS', 'Google Cloud Platform', 'Vercel', 'CI/CD workflows'],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white/95 dark:bg-black/95 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Basanth</h2>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Full Stack & Systems Engineer
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-2">
              Building intelligent, scalable, and compute‑aware applications
            </p>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>
              I build <strong>production‑grade systems</strong> that integrate{' '}
              <strong>
                intelligence, data, and compute constraints
              </strong>{' '}
              across web and mobile platforms.
            </p>

            <p>
              Experienced in <strong>JavaScript and TypeScript</strong>, cloud
              deployments, data‑driven features, and{' '}
              <strong>production‑ready architectures</strong>. I enjoy working
              end‑to‑end — from clean, thoughtful UIs to backend systems that
              scale, stay consistent, and perform under real‑world constraints.
            </p>
          </div>
        </section>

        <hr className="border-zinc-200 dark:border-zinc-800 my-20" />

        {/* Projects Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-12">Selected Projects</h2>

          <div className="space-y-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                subtitle={project.subtitle}
                description={project.description}
                highlights={project.highlights}
                demonstrates={project.demonstrates}
              />
            ))}
          </div>
        </section>

        <hr className="border-zinc-200 dark:border-zinc-800 my-20" />

        {/* Technical Focus Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-12">Technical Focus</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technicalFocusAreas.map((area, idx) => (
              <div key={idx}>
                <h3 className="text-lg font-semibold mb-4 text-black dark:text-white">
                  {area.category}
                </h3>
                <ul className="space-y-2">
                  {area.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="text-zinc-600 dark:text-zinc-400 flex items-start"
                    >
                      <span className="mr-3 text-zinc-400">▪</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-zinc-200 dark:border-zinc-800 my-20" />

        {/* Engineering Philosophy Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-8">Engineering Philosophy</h2>

          <div className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>
              I'm interested in building systems that work under real‑world
              constraints — latency, concurrency, data consistency, security,
              and scale. My long‑term focus is on intelligent systems that sit
              at the intersection of software engineering, data, and
              compute‑aware architectures.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-200 dark:border-zinc-800 pt-12 pb-12 text-center text-zinc-600 dark:text-zinc-400">
          <p>© 2025 Basanth. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
