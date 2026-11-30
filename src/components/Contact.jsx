import { useInView } from '../hooks/useInView'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

const EMAIL = 'tridebkumarp@gmail.com'
const PHONE = '+91 7750824225'
const LINKEDIN = 'https://www.linkedin.com/in/trideb-kumar-pradhan-619663231'
const GITHUB = 'https://github.com/Trideb-kumar-Pradhan'

const CONTACT_LINKS = [
  {
    icon: FaEnvelope,
    label: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: FaPhone,
    label: PHONE,
    href: 'tel:+917750824225',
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
        <h2 className="section-title mb-5">Get in Touch</h2>

        <p
          className="stagger-child mb-8 max-w-xl text-base leading-relaxed text-slate-400"
          style={{ animationDelay: '0.06s' }}
        >
          Open to <strong className="font-semibold text-white">Full-Stack / SDE</strong> roles.
          If you want someone who owns delivery end-to-end and ships real products — like{' '}
          <a
            href="https://www.swageazy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-400 hover:text-sky-300"
          >
            swageazy.com
          </a>
          {' '}— let&apos;s talk.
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
          style={{ animationDelay: '0.38s' }}
        >
          Download Resume (PDF)
        </a>
      </div>
    </section>
  )
}
