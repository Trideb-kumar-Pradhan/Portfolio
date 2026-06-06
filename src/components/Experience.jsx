import { useInView } from '../hooks/useInView'
import SectionHeading from './SectionHeading'

const JOBS = [
  {
    company: 'Swageazy',
    role: 'Full Stack Developer',
    location: 'India',
    period: 'Feb 2025 – Present',
    current: true,
    highlights: [
      'E-commerce & ops platforms: vendor, inventory, finance, and order workflows.',
      'Reusable React library with Material UI, Tailwind CSS, and MobX.',
      'REST API integration and MongoDB/SQL optimization for core modules.',
      'Agile delivery with Jira and Postman.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'MySQL', 'MobX', 'MUI'],
  },
  {
    company: 'Alok Industries Limited',
    role: 'Full Stack Developer',
    location: 'India',
    period: 'Aug 2022 – Jan 2025',
    current: false,
    highlights: [
      'Enterprise apps with React, Node.js, and Express for internal operations.',
      'REST APIs for dashboards and operational tracking.',
      'Performance improvements and stakeholder-aligned delivery.',
    ],
    stack: ['React', 'Node.js', 'Express', 'REST APIs'],
  },
]

export default function Experience() {
  const { ref, isVisible } = useInView()

  return (
    <section id="experience" className="scroll-mt-24">
      <div
        ref={ref}
        className={`section-container parent-visible ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      >
        <SectionHeading
          label="Experience"
          title="Work history"
          subtitle="Roles where I owned features from frontend through API and database."
        />

        <div className="relative pl-8 md:pl-10">
          <div
            className={`timeline-line absolute left-[5px] top-0 w-px md:left-[7px] ${
              isVisible ? '' : 'scale-y-0'
            }`}
            style={{ height: 'calc(100% - 1rem)' }}
          />

          <div className="space-y-8">
            {JOBS.map((job, i) => (
              <article
                key={job.company}
                className="glass-card stagger-child relative p-6 md:p-7"
                style={{ animationDelay: `${0.1 + i * 0.12}s` }}
              >
                <div className="timeline-dot absolute -left-8 top-7 h-3 w-3 rounded-full md:-left-10" />

                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-white">{job.company}</h3>
                      {job.current && (
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-medium text-sky-400">{job.role}</p>
                    <p className="text-sm text-slate-500">{job.location}</p>
                  </div>
                  <p className="font-mono text-sm text-slate-400">{job.period}</p>
                </div>

                <ul className="mt-4 space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono rounded border border-slate-800 bg-slate-900/80 px-2 py-0.5 text-xs text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
