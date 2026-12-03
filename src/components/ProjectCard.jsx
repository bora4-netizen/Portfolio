import { motion } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'
import { fadeUp } from '../lib/animations'

export default function ProjectCard({ project, index = 0 }) {
  const { title, category, year, description, image, tech, github, demo } = project

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: (index % 3) * 0.08 }}
      className="group card-surface relative flex flex-col overflow-hidden transition-colors duration-300 hover:border-primary/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={`${title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent opacity-80" />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-hairline bg-base/70 px-3 py-1 text-xs font-medium text-secondary backdrop-blur">
            {category}
          </span>
          <span className="rounded-full border border-hairline bg-base/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur">
            {year}
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center gap-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-base transition hover:bg-primary hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-base/70 px-4 py-2 text-xs font-semibold text-ink backdrop-blur transition hover:border-primary/60 hover:text-primary"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-ink transition-colors group-hover:text-primary">
            {title}
          </h3>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary" />
        </div>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-hairline bg-ink/5 px-2.5 py-1 text-xs font-medium text-ink/75"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}