import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import { projects, projectFilters } from '../data/projects'
import { viewportOnce } from '../lib/animations'

export default function Projects() {
  const [active, setActive] = useState('All Projects')

  const filtered =
    active === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="section-pad relative bg-surface">
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <div className="container-px">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work &"
          highlight="case studies."
          description="A selection of products I've designed and engineered — from storefronts to full-stack platforms."
        />

        {/* filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {projectFilters.map((f) => {
            const isActive = active === f
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#8B5CF6,#06B6D4)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            )
          })}
        </motion.div>

        {/* grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}