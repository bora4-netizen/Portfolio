import { motion } from 'framer-motion'
import { Code2, FolderGit2, Cpu, Layers, Rocket } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { fadeUp, viewportOnce } from '../lib/animations'

const stats = [
  {
    icon: Code2,
    value: '3+',
    label: 'Development Experience',
    sub: 'Years building for the web',
    color: 'text-secondary',
  },
  {
    icon: FolderGit2,
    value: '19+',
    label: 'Projects Completed',
    sub: 'Across web & automation',
    color: 'text-primary',
  },
  {
    icon: Cpu,
    value: '18+',
    label: 'Technologies Learned',
    sub: 'Always expanding the stack',
    color: 'text-secondary',
  },
]

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-[#f8faff] dark:bg-surface">
      {/* Light-mode decorative wave washes (top-left, bottom-left, top-right) */}
      <div className="pointer-events-none absolute top-0 left-0 -translate-x-1/5 -translate-y-1/5 w-[600px] h-[600px] rounded-full bg-purple-200/45 blur-[120px] dark:hidden" />
      <div className="pointer-events-none absolute bottom-0 left-0 translate-x-1/6 translate-y-1/5 w-[480px] h-[480px] rounded-full bg-blue-200/45 blur-[100px] dark:hidden" />
      <div className="pointer-events-none absolute top-0 right-0 -translate-x-1/6 translate-y-1/6 w-[520px] h-[520px] rounded-full bg-cyan-200/45 blur-[100px] dark:hidden" />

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
            {/* dot-matrix grids near top-right and bottom-left of the portrait frame */}
            <div
              className="pointer-events-none absolute top-12 right-12 z-0 w-20 h-20 bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%_25%,rgba(15,23,42,0.06)_25%_50%,transparent_50%_75%,rgba(15,23,42,0.06)_75%_100%)] dark:bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%_25%,rgba(255,255,255,0.08)_25%_50%,transparent_50%_75%,rgba(255,255,255,0.08)_100%)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black_60%,transparent_100%)]"
            />
            <div
              className="pointer-events-none absolute -bottom-12 left-12 z-0 w-20 h-20 bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%_25%,rgba(15,23,42,0.06)_25%_50%,transparent_50%_75%,rgba(15,23,42,0.06)_75%_100%)] dark:bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%_25%,rgba(255,255,255,0.08)_25%_50%,transparent_50%_75%,rgba(255,255,255,0.08)_100%)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black_60%,transparent_100%)]"
            />

            {/* soft circular orbit line around the card */}
            <div
              className="pointer-events-none absolute inset-0 z-0 rounded-[34px] border border-[#7c5dfa]/25 dark:border-primary/20 shadow-[0_0_24px_-8px_rgba(124,93,250,0.25)]"
            />

            {/* tilted square gradient card framing the single portrait */}
            <div className="relative z-10 -rotate-6 rounded-[28px] p-[2.5px] shadow-[0_26px_70px_-20px_rgba(124,93,250,0.32)] bg-gradient-to-tr from-[#7c5dfa] via-[#6366f1] to-[#60a5fa]">
              <div className="relative rounded-[26px] bg-[#f8faff]/55 dark:bg-[#0b0f26]/40 backdrop-blur-sm p-1">
                {/* single portrait scaled slightly larger so head/hair pop above the card */}
              <img
                src="/profile.png"
                alt="Portrait of Bora Chork"
                  className="w-full h-auto object-cover object-position-bottom-right rounded-[24px] scale-105"
                />
              </div>
            </div>

            {/* front </> badge layered over the card */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-[40px] z-30 flex items-center gap-1.5 rounded-xl border border-white/60 bg-white/80 dark:border-white/10 dark:bg-[#0b0f26]/80 px-3 py-1.5 text-xs font-mono font-bold text-ink dark:text-white shadow-[0_10px_24px_-10px_rgba(15,23,42,0.15)]">
              <Code2 className="h-3.5 w-3.5" />
              &lt;/&gt;
            </div>

            {/* floating badges around the frame */}
            {/* top-left </> badge (icon only) */}
            <div className="absolute -top-5 -left-5 z-20 grid h-10 w-10 place-items-center rounded-xl border border-white/70 bg-white/80 dark:border-white/10 dark:bg-[#0b0f26]/80 text-primary shadow-[0_10px_24px_-10px_rgba(15,23,42,0.15)]">
              <Code2 className="h-5 w-5" />
            </div>
            {/* right rocket/icon badge */}
            <div className="absolute top-1/2 -translate-y-1/2 right-[-14px] z-20 grid h-12 w-12 place-items-center rounded-2xl border border-white/70 bg-white/80 dark:border-white/10 dark:bg-[#0b0f26]/80 text-primary shadow-[0_10px_24px_-10px_rgba(15,23,42,0.15)]">
              <Rocket className="h-5 w-5" />
            </div>
            {/* bottom-right </> badge (icon only) */}
            <div className="absolute -bottom-5 right-2 z-20 grid h-10 w-10 place-items-center rounded-xl border border-white/70 bg-white/80 dark:border-white/10 dark:bg-[#0b0f26]/80 text-primary shadow-[0_10px_24px_-10px_rgba(15,23,42,0.15)]">
              <Code2 className="h-5 w-5" />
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

            {/* gradient accent bar underneath the headline */}
            <div className="h-[4px] w-[96px] rounded-full bg-gradient-to-r from-primary via-secondary to-primary shadow-[0_0_16px_-4px_rgba(124,93,250,0.45)]" />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="flex flex-col gap-4 text-base leading-relaxed text-[#334155] dark:text-muted sm:text-lg"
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
                  className="p-5 rounded-2xl border border-slate-200/60 bg-white/80 dark:border-white/10 dark:bg-[#0b0f26]/40 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.06)] dark:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)] transition-colors hover:border-primary/40 dark:hover:border-primary/30"
                >
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl border border-slate-200/50 bg-white dark:border-white/10 dark:bg-[#0b0f26]/30 text-sm transition-colors group-hover:border-primary/40">
                    <s.icon className={`h-5 w-5 ${s.color}`} />
                  </span>
                  <p className="text-2xl font-bold text-ink dark:text-white">{s.value}</p>
                  <p className="mt-1 text-sm font-medium text-ink/85 dark:text-white/85">
                    {s.label}
                  </p>
                  <p className="mt-1 text-xs text-muted dark:text-muted/70">
                    {s.sub}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
