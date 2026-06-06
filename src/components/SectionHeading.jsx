import { useInView } from '../hooks/useInView'

export default function SectionHeading({ label, title, subtitle }) {
  const { ref, isVisible } = useInView(0.2)

  return (
    <div
      ref={ref}
      className={`mb-8 md:mb-10 ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
    >
      {label && <p className="section-label mb-3">{label}</p>}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
      <div className={`heading-line mt-5 ${isVisible ? 'line-drawn' : ''}`} />
    </div>
  )
}
