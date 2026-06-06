import { useInView } from '../hooks/useInView'
import SectionHeading from './SectionHeading'
import { HiCode, HiLightningBolt, HiUserGroup } from 'react-icons/hi'

const HIGHLIGHTS = [
  {
    icon: HiCode,
    title: 'Full-Stack Craft',
    desc: '3.5+ years across React, Node.js, MongoDB & SQL — from UI to database.',
  },
  {
    icon: HiLightningBolt,
    title: 'Production Focus',
    desc: 'E-commerce & enterprise ops: inventory, orders, vendor & finance workflows.',
  },
  {
    icon: HiUserGroup,
    title: 'Collaboration',
    desc: 'Agile teams, clear communication, and code that the next developer can maintain.',
  },
]

export default function About() {
  const { ref, isVisible } = useInView()

  return (
    <section id="about" className="scroll-mt-24">
      <div
        ref={ref}
        className={`section-container parent-visible ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      >
        <SectionHeading
          label="About"
          title="Who I am"
          subtitle="A developer who cares about clarity, reliability, and shipping work that holds up in production."
        />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div
            className="glass-card stagger-child p-7 md:p-9"
            style={{ animationDelay: '0.08s' }}
          >
            <p className="text-base leading-relaxed text-slate-300">
              I&apos;m <strong className="font-semibold text-white">Trideb Kumar Pradhan</strong>,
              a Full Stack Developer based in India. I build web applications that solve real
              operational problems — not demos that never ship.
            </p>
            <p className="mt-5 leading-relaxed text-slate-400">
              At <strong className="text-slate-200">Swageazy</strong> (Feb 2025 – Present), I work
              on large-scale e-commerce and internal platforms. Before that, at{' '}
              <strong className="text-slate-200">Alok Industries</strong> (Aug 2022 – Jan 2025), I
              delivered enterprise dashboards and APIs for internal teams.
            </p>
            <p className="mt-5 leading-relaxed text-slate-400">
              MCA, Guru Ghasidas Vishwavidyalaya (7.96 CGPA) · MERN certified, Crio.Do (2023).
            </p>
          </div>

          <div className="grid gap-4">
            {HIGHLIGHTS.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="glass-card stagger-child flex gap-4 p-5"
                  style={{ animationDelay: `${0.15 + i * 0.08}s` }}
                >
                  <div className="icon-box h-11 w-11 shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
