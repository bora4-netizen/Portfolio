import { motion } from 'framer-motion'
import { Code2, LayoutGrid, GraduationCap, Rocket, User } from 'lucide-react'
import { fadeUp, viewportOnce } from '../lib/animations'

const stats = [
  {
    icon: Code2,
    value: '3+',
    label: 'Development Experience',
    sub: 'Years building for the web',
    iconBg: 'from-[#8b5cf6] to-[#4f46e5]',
    bar: 'from-[#4f46e5] to-[#8b5cf6]',
  },
  {
    icon: LayoutGrid,
    value: '19+',
    label: 'Projects Completed',
    sub: 'Across web & automation',
    iconBg: 'from-[#60a5fa] to-[#2563eb]',
    bar: 'from-[#2563eb] to-[#0ea5e9]',
  },
  {
    icon: GraduationCap,
    value: '18+',
    label: 'Technologies Learned',
    sub: 'Always expanding the stack',
    iconBg: 'from-[#e879f9] to-[#a855f7]',
    bar: 'from-[#d946ef] to-[#a855f7]',
  },
]

const dots =
  'pointer-events-none absolute bg-[radial-gradient(circle,rgba(124,93,250,0.35)_2px,transparent_2.5px)] [background-size:16px_16px]'

const badge =
  'absolute z-30 grid place-items-center rounded-2xl border border-white bg-white/90 shadow-[0_16px_32px_-12px_rgba(79,70,229,0.35)] dark:border-white/10 dark:bg-[#0b0f26]/90'

// Half of the orbit ring. "back" sits behind the portrait, "front" sits above it.
function Orbit({ half }) {
  const isFront = half === 'front'

  return (
    <svg
      viewBox="0 0 380 380"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${
        isFront ? 'z-20' : 'z-0'
      }`}
    >
      <defs>
        <linearGradient id={`orbit-${half}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6d5dfc" />
          <stop offset="50%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      <g transform="rotate(-3 188 222)">
        <path
          d={`M 3 222 A 185 62 0 0 ${isFront ? 0 : 1} 373 222`}
          fill="none"
          stroke={`url(#orbit-${half})`}
          strokeWidth="2.5"
        />
        {isFront && <circle cx="352" cy="245" r="4.5" fill="#3b82f6" />}
      </g>
    </svg>
  )
}

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-[#f8faff] dark:bg-surface">
      {/* Light-mode decorative wave washes (top-left, bottom-left, top-right) */}
      <div className="pointer-events-none absolute top-0 left-0 -translate-x-1/5 -translate-y-1/5 w-[600px] h-[600px] rounded-full bg-purple-200/45 blur-[120px] dark:hidden" />
      <div className="pointer-events-none absolute bottom-0 left-0 translate-x-1/6 translate-y-1/5 w-[480px] h-[480px] rounded-full bg-blue-200/45 blur-[100px] dark:hidden" />
      <div className="pointer-events-none absolute top-0 right-0 -translate-x-1/6 translate-y-1/6 w-[520px] h-[520px] rounded-full bg-cyan-200/45 blur-[100px] dark:hidden" />

      <div className="container-px relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {/* left visual: all positions use a 380 x 380 grid so it scales together */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-[480px]"
          >
            {/* dot grids */}
            <div className={`${dots} left-[76%] top-[2%] h-[21%] w-[18%]`} />
            <div className={`${dots} left-[68%] top-[103%] h-[13%] w-[22%]`} />

            {/* tilted gradient card */}
            <svg viewBox="0 0 380 380" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_24px_30px_rgba(79,70,229,0.28)]">
              <defs>
                <linearGradient id="card-fill" x1="0.2" y1="0" x2="0.6" y2="1">
                  <stop offset="0%" stopColor="#b9a4fb" />
                  <stop offset="50%" stopColor="#7266f1" />
                  <stop offset="100%" stopColor="#4f8df7" />
                </linearGradient>
                {/* keeps the hoodie inside the card's bottom edge, head stays free */}
                <clipPath id="portrait-clip" clipPathUnits="objectBoundingBox">
                  <path transform="scale(0.0026316)" d="M -200 -80 H 460 V 260 L 322 335 Q 312 366 280 362 L 70 333 Q 40 328 36 300 L -200 260 Z" />
                </clipPath>
              </defs>
              <path d="M 97 86 Q 110 42 155 52 L 311 85 Q 356 95 347 140 L 314 320 Q 305 365 259 359 L 74 333 Q 28 327 41 283 Z" fill="url(#card-fill)" />
            </svg>

            <Orbit half="back" />

            {/* portrait: anchored to the right side of profile.png, empty left side is ignored */}
            <div className="absolute inset-0 z-10 [clip-path:url(#portrait-clip)]">
              <img
                src="/profile.png"
                alt="Portrait of Bora Chork"
                className="absolute bottom-[5%] right-[1.5%] h-full w-auto max-w-none"
              />
            </div>

            <Orbit half="front" />

            {/* </> badge, top left */}
            <div className={`${badge} left-[9%] top-[14%] h-[16%] w-[16%] -rotate-12 text-[#0b0f2e] dark:text-white`}>
              <Code2 className="h-1/2 w-1/2" strokeWidth={2.5} />
            </div>

            {/* rocket badge, right */}
            <div className={`${badge} left-[84%] top-[35%] h-[14%] w-[14%] rotate-6 text-[#2563eb]`}>
              <Rocket className="h-1/2 w-1/2 fill-current" />
            </div>
          </motion.div>

          {/* right copy */}
          <div className="flex flex-col gap-5">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="flex flex-col items-start gap-4"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ede9fe] to-[#dbeafe] px-4 py-1.5 text-sm font-semibold text-[#1e1b4b] dark:from-white/10 dark:to-white/5 dark:text-white">
                <User className="h-4 w-4 fill-[#4f46e5] text-[#4f46e5]" />
                About Me
              </span>

              <h2 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0b0f2e] dark:text-white sm:text-5xl xl:text-[56px]">
                A developer who
                <br />
                <span className="bg-gradient-to-r from-[#9333ea] via-[#4f46e5] to-[#0284f8] bg-clip-text text-transparent">
                  cares about
                </span>{' '}
                craft.
              </h2>

              <div className="h-[4px] w-[72px] rounded-full bg-gradient-to-r from-[#7c3aed] to-[#38bdf8]" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="flex flex-col gap-4 text-base leading-relaxed text-[#1e2a52] dark:text-muted sm:text-[17px]"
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
                  className="relative overflow-hidden rounded-2xl border border-white bg-white/80 p-4 pb-5 shadow-[0_14px_34px_-14px_rgba(79,70,229,0.25)] dark:border-white/10 dark:bg-[#0b0f26]/40"
                >
                  <span
                    className={`mb-3 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br text-white shadow-lg ${s.iconBg}`}
                  >
                    <s.icon className="h-5 w-5" />
                  </span>
                  <p className="text-2xl font-extrabold leading-none text-[#0b0f2e] dark:text-white">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm font-bold leading-tight text-[#0b0f2e] dark:text-white/90">
                    {s.label}
                  </p>
                  <p className="mt-1 text-xs text-[#334155] dark:text-muted/70">
                    {s.sub}
                  </p>

                  {/* two-tone bottom line */}
                  <div className="absolute bottom-0 left-2 right-6 h-[3px] rounded-full bg-indigo-100 dark:bg-white/10">
                    <div className={`h-full w-1/2 rounded-full bg-gradient-to-r ${s.bar}`} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}