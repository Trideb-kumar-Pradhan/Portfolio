import { useInView } from '../hooks/useInView'
import SectionHeading from './SectionHeading'
import { HiAcademicCap, HiBadgeCheck } from 'react-icons/hi'

const EDUCATION = [
  {
    icon: HiAcademicCap,
    school: 'Guru Ghasidas Vishwavidyalaya',
    degree: 'Master of Computer Applications (MCA)',
    detail: 'CGPA: 7.96',
    year: 'Completed',
  },
  {
    icon: HiBadgeCheck,
    school: 'Crio.Do',
    degree: 'MERN Full Stack Certification',
    detail: 'React, Node.js, MongoDB — project-based program',
    year: '2023',
  },
]

export default function Education() {
  const { ref, isVisible } = useInView()

  return (
    <section id="education" className="scroll-mt-24">
      <div
        ref={ref}
        className={`section-container parent-visible ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      >
        <SectionHeading
          label="Education"
          title="Academic background"
          subtitle="Formal training complemented by intensive full-stack certification."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {EDUCATION.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={item.school}
                className="glass-card stagger-child p-6"
                style={{ animationDelay: `${0.08 + i * 0.1}s` }}
              >
                <div className="icon-box mb-4 h-12 w-12">
                  <Icon size={24} />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-white">{item.school}</h3>
                  <span className="font-mono text-sm text-slate-400">{item.year}</span>
                </div>
                <p className="mt-2 text-slate-300">{item.degree}</p>
                <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
