import { useInView } from '../hooks/useInView'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const EMAIL = 'tridebkumarp@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/trideb-kumar-pradhan-619663231'
const GITHUB = '#'

const CONTACT_LINKS = [
  {
    icon: FaEnvelope,
    label: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: LINKEDIN,
    external: true,
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    href: GITHUB,
    external: true,
  },
]

export default function Contact() {
  const { ref, isVisible } = useInView()

  return (
    <section id="contact" className="scroll-mt-24">
      <div
        ref={ref}
        className={`section-container parent-visible max-w-2xl ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      >
        <div className="mb-5 flex items-center gap-4">
          <h2 className="shrink-0 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get in Touch
          </h2>
          <span
            className={`contact-title-line h-[3px] flex-1 max-w-[140px] rounded-full ${isVisible ? 'line-visible' : ''}`}
            aria-hidden="true"
          />
        </div>

        <p
          className="stagger-child mb-8 max-w-xl text-base leading-relaxed text-slate-400"
          style={{ animationDelay: '0.06s' }}
        >
          I&apos;m open to opportunities where I can work on challenging full-stack
          problems and build impactful products. Feel free to reach out.
        </p>

        <ul className="flex flex-col gap-3">
          {CONTACT_LINKS.map((item, i) => {
            const Icon = item.icon
            return (
              <li key={item.label} className="stagger-child" style={{ animationDelay: `${0.1 + i * 0.06}s` }}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 rounded-lg border border-slate-700/90 bg-slate-900/70 px-4 py-3.5 font-medium text-sky-400 transition-colors hover:border-slate-600 hover:bg-slate-800/80 hover:text-sky-300"
                >
                  <Icon className="shrink-0 text-lg" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href="/Trideb_Kumar_Pradhan_Resume.pdf"
          download
          className="btn-resume stagger-child mt-6 inline-flex rounded-lg px-5 py-3 text-sm font-semibold transition-colors"
          style={{ animationDelay: '0.32s' }}
        >
          Download Resume (PDF)
        </a>
      </div>
    </section>
  )
}
