import { motion } from 'framer-motion'
import { Code2, FolderGit2, Cpu, Layers } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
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
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-secondary/20 blur-2xl" />
            <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-primary/20 blur-2xl" />

            {/* radial glow + glowing ring backdrop */}
            <div className="pointer-events-none absolute inset-0 z-0 scale-110 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(124,60,245,0.5),rgba(47,140,245,0.28)_45%,transparent_72%)] blur-2xl" />
            <div className="pointer-events-none absolute inset-0 z-0 rounded-full shadow-[0_0_90px_-10px_rgba(124,60,245,0.6)] ring-1 ring-white/15" />

            <div className="card-surface relative z-10 overflow-hidden rounded-full border border-white/10 bg-[#0b0f26]/70 p-2 shadow-[0_30px_80px_-30px_rgba(14,22,70,0.85)] backdrop-blur">
              <img
                src="/profile.png"
                alt="Portrait of Bora Chork"
                className="aspect-square w-full rounded-full object-cover object-[72%_12%]"
              />
            </div>

            {/* floating badges */}
            <div className="card-surface absolute -right-3 top-8 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-bold text-ink shadow-[0_18px_40px_-20px_rgba(14,22,70,0.5)] backdrop-blur sm:-right-5">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary/15 text-primary">
                <Layers className="h-4 w-4" />
              </span>
              full-stack
            </div>
            <div className="card-surface absolute -left-3 bottom-10 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 font-mono text-sm font-bold text-ink shadow-[0_18px_40px_-20px_rgba(14,22,70,0.5)] backdrop-blur sm:-left-5">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-secondary/15 text-secondary">
                <Code2 className="h-4 w-4" />
              </span>
              &lt;developer /&gt;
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