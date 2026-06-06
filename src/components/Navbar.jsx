import { useState, useEffect } from 'react'
import tridebPhoto from '../assets/Trideb.png'
import { useActiveSection } from '../hooks/useActiveSection'

const NAV = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(['hero', ...NAV.map((n) => n.id)])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030712]/90 py-3 backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="section-container !py-0 flex items-center justify-between">
        <a
          href="#hero"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <img
            src={tridebPhoto}
            alt="Trideb Kumar Pradhan"
            className="h-9 w-9 rounded-full border-2 border-sky-500/40 object-cover object-top ring-2 ring-sky-500/10"
          />
          <span className="hidden font-semibold text-white sm:inline">
            Trideb Kumar Pradhan
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV.map(({ label, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`nav-link text-sm font-medium transition-colors ${
                  active === id
                    ? 'active text-sky-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-0.5 w-6 rounded-full bg-slate-200 transition-all ${
                open && i === 0
                  ? 'translate-y-2 rotate-45'
                  : open && i === 1
                    ? 'opacity-0'
                    : open && i === 2
                      ? '-translate-y-2 -rotate-45'
                      : ''
              }`}
            />
          ))}
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-[#030712]/98 backdrop-blur-md md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        } transition-opacity duration-300`}
      >
        {NAV.map(({ label, id }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            className="text-xl font-semibold text-slate-300 hover:text-white"
          >
            {label}
          </a>
        ))}
      </div>
    </header>
  )
}
