import { motion } from 'framer-motion'
import { Code2, FolderGit2, Cpu } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import aboutPortrait from '../assets/images/about-portrait.svg'
import { fadeUp, viewportOnce } from '../lib/animations'

const stats = [
  {
    icon: Code2,
    value: '3+',
    label: 'Development Experience',
    sub: 'Years building for the web',
  },
  {
    icon: FolderGit2,
    value: '19+',
    label: 'Projects Completed',
    sub: 'Across web & automation',
  },
  {
    icon: Cpu,
    value: '18+',
    label: 'Technologies Learned',
    sub: 'Always expanding the stack',
  },
]

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-surface">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />

      <div className="container-px">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {/* left visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-2xl bg-secondary/20 blur-2xl" />
            <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-2xl bg-primary/20 blur-2xl" />
            <div className="card-surface relative overflow-hidden p-2">
              <img
                src={aboutPortrait}
                alt="Portrait illustration of Bora Chork"
                className="w-full rounded-xl"
              />
            </div>
          </motion.div>

          {/* right copy */}
          <div className="flex flex-col gap-6">
            <SectionTitle
              align="left"
              eyebrow="About Me"
              title="A developer who"
              highlight="cares about craft."
            />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="flex flex-col gap-4 text-base leading-relaxed text-muted sm:text-lg"
            >
              <p>
                I&apos;m Bora Chork, a Full-Stack Developer who turns ideas into
                polished digital products. I work across the entire stack —
                crafting responsive interfaces and building the robust backends
                that power them.
              </p>
              <p>
                My interests span modern frontend architecture, clean API design,
                and the small interaction details that make an app feel
                exceptional. I care about performance, accessibility, and code
                that others enjoy working with.
              </p>
              <p>
                I&apos;m a continuous learner — always exploring new tools,
                refining my craft, and taking on challenges that push me to grow.
              </p>
            </motion.div>

            <div className="mt-2 grid gap-4 sm:grid-cols-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="card-surface group p-5 transition-colors hover:border-primary/40"
                >
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl border border-hairline bg-ink/5 text-secondary transition-colors group-hover:text-primary">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <p className="text-2xl font-bold text-ink">{s.value}</p>
                  <p className="mt-1 text-sm font-medium text-ink/85">
                    {s.label}
                  </p>
                  <p className="mt-1 text-xs text-muted">{s.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}