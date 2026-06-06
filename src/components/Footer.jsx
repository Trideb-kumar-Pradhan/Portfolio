export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 py-8">
      <div className="section-container !py-0 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {year} Trideb Kumar Pradhan · Full Stack Developer
        </p>
        <div className="flex gap-6 text-sm">
          {[
            { label: 'About', href: '#about' },
            { label: 'Projects', href: '#projects' },
            { label: 'Contact', href: '#contact' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-slate-500 transition-colors hover:text-sky-400"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
