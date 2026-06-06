import { useInView } from '../hooks/useInView'
import SectionHeading from './SectionHeading'

const SKILL_GROUPS = [
  {
    title: 'Frontend',
    skills: [
      'React.js', 'Redux', 'MobX', 'TypeScript', 'JavaScript',
      'Tailwind CSS', 'Material UI', 'Bootstrap', 'HTML5', 'CSS3',
    ],
  },
  {
    title: 'Backend & Data',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'MongoDB', 'MySQL'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Docker', 'AWS', 'Postman', 'Jira'],
  },
]

export default function Skills() {
  const { ref, isVisible } = useInView()

  return (
    <section id="skills" className="scroll-mt-24">
      <div
        ref={ref}
        className={`section-container parent-visible ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      >
        <SectionHeading
          label="Skills"
          title="Technical toolkit"
          subtitle="Technologies I use day-to-day on production codebases."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => (
            <div
              key={group.title}
              className="glass-card stagger-child p-6"
              style={{ animationDelay: `${0.08 + gi * 0.1}s` }}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="h-0.5 w-8 rounded bg-sky-500" />
                <h3 className="font-semibold text-white">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag rounded-md border border-slate-700/80 bg-slate-900/60 px-2.5 py-1 text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
