import { motion } from 'framer-motion'

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-base disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary:
    'text-white bg-[linear-gradient(90deg,#8B5CF6,#06B6D4,#8B5CF6)] bg-[length:200%_auto] hover:bg-right hover:shadow-glow hover:-translate-y-0.5',
  ghost:
    'text-ink border border-hairline bg-ink/5 hover:border-primary/50 hover:bg-ink/10 hover:-translate-y-0.5',
  subtle:
    'text-muted hover:text-ink bg-transparent',
}

const sizes = {
  sm: 'px-4 py-2',
  md: 'px-6 py-3',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  icon: Icon,
  iconRight: IconRight,
  ...props
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const inner = (
    <>
      {Icon && <Icon className="h-4 w-4" />}
      <span>{children}</span>
      {IconRight && (
        <IconRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={cls}
        whileTap={{ scale: 0.97 }}
        {...props}
      >
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={cls}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {inner}
    </motion.button>
  )
}