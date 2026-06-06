import { useState, useEffect } from 'react'
import { HiArrowRight, HiDownload } from 'react-icons/hi'
import tridebPhoto from '../assets/Trideb.png'
import AnimatedBackground from './AnimatedBackground'
import GlowButton from './GlowButton'

const ROLES = [
  'Full Stack Developer',
  'React & Node.js',
  'MERN Stack',
]

const STATS = [
  { value: '3.5+', label: 'Years Exp.' },
  { value: '10+', label: 'Modules' },
  { value: '2', label: 'Companies' },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setDeleting(true), 2200)
          }
        } else if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setDeleting(false)
          setRoleIndex((i) => (i + 1) % ROLES.length)
        }
      },
      deleting ? 45 : 90
    )
    return () => clearTimeout(timeout)
  }, [displayText, deleting, roleIndex])

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
      <AnimatedBackground />

      <div className="section-container relative z-10 w-full pt-28 pb-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_auto]">
          <div>
            <p
              className="hero-fade mb-5 inline-flex items-center gap-2 text-sm text-slate-400"
              style={{ '--delay': '0.05s' }}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open to full-time opportunities
            </p>

            <p className="hero-fade mb-2 text-slate-400" style={{ '--delay': '0.12s' }}>
              Hi, I&apos;m
            </p>

            <h1
              className="hero-fade text-[clamp(2.25rem,7vw,3.75rem)] font-bold leading-tight tracking-tight text-white"
              style={{ '--delay': '0.2s' }}
            >
              Trideb Kumar Pradhan
            </h1>

            <p
              className="hero-fade mt-4 h-7 font-mono text-base text-sky-400 sm:text-lg"
              style={{ '--delay': '0.32s' }}
            >
              <span className="cursor-blink">{displayText}</span>
            </p>

            <p
              className="hero-fade mt-6 max-w-lg text-base leading-relaxed text-slate-400"
              style={{ '--delay': '0.42s' }}
            >
              Full-stack engineer building e-commerce and enterprise platforms with
              React, Node.js, and modern databases. Focused on clean code, reliable
              APIs, and shipping features that teams depend on.
            </p>

            <div
              className="hero-fade mt-8 flex flex-wrap gap-3"
              style={{ '--delay': '0.52s' }}
            >
              <GlowButton href="#projects">
                View Projects <HiArrowRight size={16} />
              </GlowButton>
              <GlowButton href="#contact" variant="outline">
                Contact Me
              </GlowButton>
              <GlowButton href="/Trideb_Kumar_Pradhan_Resume.pdf" variant="ghost" download>
                <HiDownload size={16} /> Resume
              </GlowButton>
            </div>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="avatar-frame overflow-hidden rounded-full">
              <img
                src={tridebPhoto}
                alt="Trideb Kumar Pradhan"
                className="h-48 w-48 rounded-full object-cover object-top sm:h-56 sm:w-56"
              />
            </div>

            <div className="grid w-full max-w-xs grid-cols-3 gap-3">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className="stat-card hero-fade rounded-lg px-2 py-3.5 text-center"
                  style={{ '--delay': `${0.7 + i * 0.08}s` }}
                >
                  <p className="text-lg font-bold text-white sm:text-xl">{stat.value}</p>
                  <p className="mt-0.5 text-[0.65rem] text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
