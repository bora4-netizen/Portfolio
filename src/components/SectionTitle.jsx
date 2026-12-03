import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../lib/animations'

export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}) {
  const alignCls =
    align === 'left' ? 'text-left items-start' : 'text-center items-center'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`flex flex-col ${alignCls} gap-4`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-ink/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="max-w-2xl text-balance text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}