import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { experiences } from '../data/experience'
import { viewportOnce } from '../lib/animations'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative bg-surface">
      <div className="pointer-events-none absolute left-0 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-[130px]" />

      <div className="container-px">
        <SectionTitle
          eyebrow="Experience"
          title="My professional"
          highlight="journey."
          description="The roles and teams that shaped how I build, ship, and collaborate."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* gradient line */}
          <div className="absolute left-[15px] top-2 h-full w-px bg-gradient-to-b from-primary via-secondary to-transparent sm:left-[19px]" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* dot */}
                <span className="absolute left-0 top-6 grid h-8 w-8 place-items-center rounded-full border border-hairline bg-base sm:h-10 sm:w-10">
                  <span className="h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,#8B5CF6,#06B6D4)]" />
                </span>

                <div className="card-surface group p-6 transition-colors hover:border-primary/40 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-ink transition-colors group-hover:text-primary sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-ink/75">
                        <Briefcase className="h-4 w-4 text-secondary" />
                        {exp.company}
                      </p>
                    </div>
                    <span className="rounded-full border border-hairline bg-ink/5 px-3 py-1 text-xs font-medium text-secondary">
                      {exp.period}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                    <span>·</span>
                    <span>{exp.type}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 flex flex-col gap-2">
                    {exp.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-sm text-ink/75"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-hairline bg-ink/5 px-2.5 py-1 text-xs font-medium text-ink/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}