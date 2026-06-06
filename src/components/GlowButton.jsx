export default function GlowButton({
  href,
  children,
  variant = 'primary',
  download,
  className = '',
  type,
}) {
  const variantClass =
    variant === 'primary'
      ? 'btn btn-primary'
      : variant === 'ghost'
        ? 'btn btn-ghost'
        : 'btn btn-outline'

  const classes = `${variantClass} ${className}`.trim()

  if (href) {
    return (
      <a href={href} download={download} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type ?? 'button'} className={classes}>
      {children}
    </button>
  )
}
