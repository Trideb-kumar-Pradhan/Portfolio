import { useInView } from '../hooks/useInView'
import SectionHeading from './SectionHeading'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const PROJECTS = [
  {
    title: 'QKART',
    subtitle: 'E-Commerce Platform',
    description:
      'Full-stack store with search, cart, JWT auth, order tracking, and REST APIs.',
    highlights: [
      'Auth, cart & checkout flows',
      'REST APIs for catalog and orders',
      'Material UI + Jest',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'MUI', 'JWT'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Vehicle Access Control',
    subtitle: 'QR Security System',
    description:
      'QR vehicle registration, scanning, and movement frequency controls.',
    highlights: [
      'QR gate authentication',
      'Access logging & admin views',
      'Movement frequency rules',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'QRCode.react'],
    github: '#',
    demo: '#',
  },
]

function ProjectCard({ project, index, delay }) {
  return (
    <article
      className="glass-card stagger-child flex flex-col overflow-hidden !p-0"
      style={{ animationDelay: delay }}
    >
      <header className="project-card-header">
        <span className="project-card-index font-mono" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-sky-400/90">
          {project.subtitle}
        </p>
        <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white md:text-[1.35rem]">
          {project.title}
        </h3>
      </header>

      <div className="p-6 md:p-7">
        <p className="text-sm leading-relaxed text-slate-400">{project.description}</p>

        <ul className="mt-4 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-slate-400">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono rounded border border-slate-800 bg-slate-900/80 px-2 py-0.5 text-xs text-slate-400"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3 border-t border-slate-800 pt-5">
          <a href={project.github} className="btn btn-outline !py-2 !px-4 text-sm">
            <FaGithub size={14} /> Code
          </a>
          <a href={project.demo} className="btn btn-primary !py-2 !px-4 text-sm">
            <FaExternalLinkAlt size={12} /> Live Demo
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const { ref, isVisible } = useInView()

  return (
    <section id="projects" className="scroll-mt-24">
      <div
        ref={ref}
        className={`section-container parent-visible ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      >
        <SectionHeading
          label="Projects"
          title="Selected work"
          subtitle="End-to-end builds that reflect how I approach real product problems."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} delay={`${0.08 + i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  )
}
