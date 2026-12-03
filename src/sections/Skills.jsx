import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { skillCategories } from '../data/skills'
import { viewportOnce } from '../lib/animations'

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative bg-surface">
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-secondary/10 blur-[130px]" />

      <div className="container-px">
        <SectionTitle
          eyebrow="Skills"
          title="Technologies I"
          highlight="work with."
          description="A versatile toolkit spanning the frontend, backend, data, and the tools that tie it all together."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: ci * 0.08, duration: 0.5 }}
              className="card-surface group p-6 transition-colors hover:border-primary/40 sm:p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <span
                  className={`h-8 w-1.5 rounded-full bg-gradient-to-b ${cat.accent}`}
                />
                <h3 className="text-lg font-semibold text-ink">{cat.title}</h3>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {cat.skills.map((s, i) => (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ delay: ci * 0.08 + i * 0.04, duration: 0.4 }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col items-center gap-2 rounded-xl border border-hairline bg-ink/[0.03] p-4 text-center transition-all hover:border-primary/40 hover:bg-ink/[0.06]"
                  >
                    <span
                      className="grid h-11 w-11 place-items-center rounded-lg border border-hairline bg-base/60 transition-shadow"
                      style={{ boxShadow: `0 0 24px -10px ${s.color}` }}
                    >
                      <s.icon className="h-6 w-6" style={{ color: s.color }} />
                    </span>
                    <span className="text-xs font-medium text-ink/75">
                      {s.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}