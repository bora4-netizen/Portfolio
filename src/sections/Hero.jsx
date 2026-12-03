import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Github, Linkedin, ArrowRight, Sparkles } from 'lucide-react'
import Button from '../components/Button'
import heroVisual from '../assets/images/hero-visual.svg'
import { fadeUp, staggerContainer } from '../lib/animations'

const socials = [
  { icon: Github, href: 'https://github.com/borachork', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/borachork', label: 'LinkedIn' },
]

const floatChips = [
  { label: 'React', className: 'left-[6%] top-[24%]', delay: 0 },
  { label: 'Node', className: 'right-[8%] top-[18%]', delay: 1.2 },
  { label: 'Laravel', className: 'left-[10%] bottom-[16%]', delay: 0.6 },
  { label: 'Spring', className: 'right-[12%] bottom-[22%]', delay: 1.8 },
]

export default function Hero() {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const glowX = useTransform(sx, (v) => `${v}px`)
  const glowY = useTransform(sy, (v) => `${v}px`)

  const handleMouse = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set(e.clientX - rect.left - rect.width / 2)
    my.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMouse}
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* background layers */}
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]"
      />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-secondary/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-primary/20 blur-[130px]" />

      {/* floating tech chips */}
      {floatChips.map((c) => (
        <motion.span
          key={c.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
          transition={{
            opacity: { delay: 0.4 + c.delay * 0.1, duration: 0.5 },
            scale: { delay: 0.4 + c.delay * 0.1, duration: 0.5 },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: c.delay,
            },
          }}
          className={`absolute hidden rounded-xl border border-hairline bg-ink/5 px-3 py-1.5 font-mono text-xs text-ink/75 backdrop-blur lg:block ${c.className}`}
        >
          {c.label}
        </motion.span>
      ))}

      <div className="container-px relative z-10 grid items-center gap-14 pb-20 lg:grid-cols-[1.1fr_0.9fr]">
        {/* left */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-6"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-ink/5 px-4 py-1.5 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-sm font-medium uppercase tracking-[0.35em] text-secondary"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-balance text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            Bora <span className="gradient-text-animated">Chork</span>
          </motion.h1>

          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <p className="text-lg font-semibold text-ink sm:text-xl">
              Full-Stack Developer
            </p>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="max-w-xl text-balance text-2xl font-semibold leading-snug text-ink/90 sm:text-3xl"
          >
            Building Digital Experiences That Make an Impact.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            I create modern, responsive, and user-friendly web applications by
            combining creativity, technology, and clean code.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center"
          >
            <Button href="#projects" size="lg" iconRight={ArrowRight}>
              Explore My Work
            </Button>
            <Button href="#contact" variant="ghost" size="lg">
              Let&apos;s Connect
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-3 pt-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-hairline bg-ink/5 text-muted transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 rounded-full bg-primary/30 blur-[90px]" />
            <img
              src={heroVisual}
              alt="Creative developer illustration of Bora Chork"
              className="w-full drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-hairline p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-secondary"
          />
        </span>
      </motion.div>
    </section>
  )
}