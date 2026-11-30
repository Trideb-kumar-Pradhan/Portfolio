import { useInView } from '../hooks/useInView'
import SectionHeading from './SectionHeading'

const PROJECTS = [
  {
    title: 'Swayy — getswayy.com',
    badge: 'Live Product',
    tech: 'Next.js, TypeScript, Node.js, Express, MySQL, React Query',
    description:
      'Consumer brand storefront for premium carry gear. Owned the full stack — Next.js frontend and Node/Express/MySQL backend — through production.',
    highlights: [
      'Storefront: auth, catalog, cart/checkout, orders, and profile.',
      'Backend: catalog admin APIs, variants, audit logs, and order emails.',
    ],
    live: 'https://getswayy.com',
  },
  {
    title: 'Swagstore Platform',
    badge: 'Production',
    tech: 'Angular, Node.js, MySQL, REST APIs',
    description:
      'Self-serve branded store builder for Swageazy enterprise clients — separate from Swayy. Clients set up, brand, stock, and publish without engineering support.',
    highlights: [
      'Setup flow: Store Info → Branding → Catalog → Live Preview/Publish.',
      'End-to-end ownership across UI and API integrations.',
    ],
  },
  {
    title: 'Vendor Portal',
    badge: 'Production',
    tech: 'React, TypeScript, Material UI, Vite',
    description:
      'Vendor operations portal where suppliers sign in, track purchase orders and invoices, review payments, and manage their company profile.',
    highlights: [
      'OTP and Google sign-in, with protected routes and cookie-based sessions.',
      'Searchable purchase orders and invoices, plus invoice upload and profile flows.',
    ],
  },
  {
    title: 'Inventory Dashboard',
    badge: 'Production',
    tech: 'React, Node.js, MySQL',
    description:
      'Inventory dashboard revamp for Swageazy ops teams — cleaner UI, reusable components, and snappier rendering.',
    highlights: [
      'UI and logic cleanup for smoother day-to-day ops workflows.',
      'Reusable components adopted across modules.',
    ],
  },
  {
    title: 'QKART',
    badge: 'Full-Stack',
    tech: 'React, Node.js, Express, MongoDB, MUI',
    description: 'E-commerce app with authentication, cart, checkout, and order tracking.',
    highlights: [
      'Auth, cart, and checkout flows.',
      'REST APIs for catalog and orders.',
    ],
  },
  {
    title: 'Vehicle Access Control',
    badge: 'Full-Stack',
    tech: 'React, Node.js, MongoDB',
    description:
      'QR vehicle registration and scanning, with movement frequency controls for gate access.',
    highlights: [
      'QR gate authentication with access logging and admin views.',
      'Movement frequency rules for controlled entry.',
    ],
    live: 'https://vscan-mu.vercel.app/',
  },
]

function ProjectCard({ project, delay }) {
  return (
    <article
      className="glass-card stagger-child flex flex-col p-6 md:p-7"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-bold tracking-tight text-white md:text-xl">{project.title}</h3>
        <span className="project-badge shrink-0">{project.badge}</span>
      </div>

      <p className="mt-3 text-sm font-medium text-sky-400">{project.tech}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

      <ul className="mt-4 space-y-2">
        {project.highlights.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
            {item}
          </li>
        ))}
      </ul>

      {project.live && (
        <div className="mt-5">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md border border-slate-600 bg-slate-800/80 px-4 py-1.5 text-sm text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            Live
          </a>
        </div>
      )}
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
          title="Projects"
          subtitle="End-to-end builds that reflect how I approach real product problems."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={`${0.08 + i * 0.08}s`} />
          ))}
        </div>
      </div>
    </section>
  )
}
