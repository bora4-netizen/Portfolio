import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTime,
  useTransform,
} from 'framer-motion'
import {
  Github,
  Linkedin,
  ArrowRight,
  Star,
  Atom,
  Code,
  Database,
  Terminal,
  Server,
  Cloud,
} from 'lucide-react'
import Button from '../components/Button'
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

      <div className="container-px relative z-10 grid items-center gap-14 pb-20 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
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
            className="text-base font-extrabold uppercase tracking-[0.3em] sm:text-lg text-secondary"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-balance text-5xl font-extrabold leading-[1.05] sm:text-7xl xl:text-[5.5rem]"
          >
            Bora <span className="gradient-text-animated">Chork</span>
          </motion.h1>

          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <Star className="h-6 w-6 fill-primary text-primary" />
            <p className="text-lg font-semibold text-ink sm:text-xl">
              Full-Stack Developer
            </p>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="max-w-xl text-balance text-2xl font-extrabold leading-tight text-ink sm:text-[2rem]"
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
                className="grid h-12 w-12 place-items-center rounded-full bg-ink/5 text-ink transition-all hover:-translate-y-0.5 hover:text-primary"
              >
                <s.icon className="h-6 w-6" />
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
            <HeroArt className="h-auto w-full lg:scale-110" />
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="h-2.5 w-2.5 rounded-full bg-secondary"
        />
        <span className="h-6 w-px bg-ink/40" />
      </motion.div>
    </section>
  )
}

/* ---------- orbit settings (change these to adjust the animation) ---------- */

const CENTER = { x: 1015, y: 440 } // center of the orb

const MAIN_ORBIT = { rx: 320, ry: 270, seconds: 28, direction: 1 } // icons
const SPARK_ORBIT = { rx: 355, ry: 305, seconds: 40, direction: -1 } // sparks
const CUBE_ORBIT = { rx: 295, ry: 245, seconds: 20, direction: -1 } // cubes

// items are spaced evenly on the main orbit, in this order
const orbitItems = [
  { icon: Github, color: '#e9e6ff' },
  { icon: Code, color: '#e9e6ff' },
  { icon: Database, color: '#4be3c1' },
  { icon: Cloud, color: '#5fd8ff' },
  { icon: Server, color: '#ff9f7a' },
  { window: true },
  { icon: Terminal, color: '#ffd166' },
  { icon: Atom, color: '#45dcf5' },
]

const sparkSizes = [16, 11, 9, 15, 12, 9, 13, 8, 14, 10]

const cubeSizes = [26, 12, 20, 14, 24, 13, 17, 19, 11]

const codeLines = [
  [14, 46, '#8f7bff'], [22, 70, '#ff7aa8'], [30, 52, '#5fd8ff'],
  [30, 64, '#ff9f7a'], [22, 40, '#8f7bff'], [14, 58, '#5fd8ff'],
]

const ringA = 'M1354 405C1340 500 1060 600 860 580C720 565 590 500 598 421'
const ringB = 'M655 592C660 665 800 692 945 686C1130 675 1310 590 1345 505'

// Moves its children around the orb. Children are drawn around point (0, 0)
// and stay upright while they travel.
function Orbiter({ time, orbit, index, total, children }) {
  const angle = useTransform(time, (t) => {
    const start = (index / total) * Math.PI * 2 - Math.PI / 2
    const turn = (t / (orbit.seconds * 1000)) * Math.PI * 2
    return start + turn * orbit.direction
  })
  const x = useTransform(angle, (a) => CENTER.x + orbit.rx * Math.cos(a))
  const y = useTransform(angle, (a) => CENTER.y + orbit.ry * Math.sin(a))

  return <motion.g style={{ x, y }}>{children}</motion.g>
}

function IconTile({ icon: Icon, color }) {
  return (
    <>
      <rect x="-42" y="-40" width="84" height="80" rx="17" fill="url(#hero-tile)" stroke="#968cff" strokeOpacity=".5" strokeWidth="2" />
      <Icon x={-26} y={-26} width={52} height={52} color={color} strokeWidth={1.8} />
    </>
  )
}

function CodeWindow() {
  return (
    <g transform="rotate(-9) translate(-62 -50)">
      <rect width="124" height="99" rx="9" fill="#1b1a48" stroke="#aaa0ff" strokeOpacity=".6" strokeWidth="1.5" />
      <path d="M0 19V9Q0 0 9 0H115Q124 0 124 9V19Z" fill="#7473c4" />
      {['#ff6b81', '#ffd166', '#4be3c1'].map((c, i) => (
        <circle key={c} cx={10 + i * 9} cy="10" r="2.5" fill={c} />
      ))}
      {codeLines.map(([x, w, c], i) => (
        <rect key={i} x={x} y={29 + i * 10} width={w} height="3" rx="1.5" fill={c} />
      ))}
    </g>
  )
}

function HeroArt({ className = '' }) {
  const elapsed = useTime()
  const reduceMotion = useReducedMotion()
  // stop the orbit for visitors who turned on "reduce motion"
  const time = useTransform(elapsed, (t) => (reduceMotion ? 0 : t))

  return (
    <svg
      viewBox="585 105 790 610"
      className={`overflow-visible ${className}`}
      role="img"
      aria-label="Glowing orb with developer icons"
    >
      <defs>
        <radialGradient id="hero-orb" cx="56%" cy="46%" r="60%">
          <stop offset="0" stopColor="#3f7cf8" />
          <stop offset=".45" stopColor="#508bfa" />
          <stop offset=".75" stopColor="#7f9dfc" stopOpacity=".92" />
          <stop offset="1" stopColor="#a779ff" stopOpacity=".85" />
        </radialGradient>
        <linearGradient id="hero-ring" gradientUnits="userSpaceOnUse" x1="600" y1="0" x2="1360" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".3" stopColor="#b66cff" />
          <stop offset=".65" stopColor="#fff" />
          <stop offset="1" stopColor="#dff6ff" />
        </linearGradient>
        <linearGradient id="hero-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".7" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id="hero-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#26245c" />
          <stop offset=".7" stopColor="#121338" />
        </linearGradient>
        <mask id="hero-mask" maskUnits="userSpaceOnUse" x="700" y="130" width="630" height="620">
          <rect x="700" y="150" width="630" height="580" fill="url(#hero-fade)" />
        </mask>
        <filter id="hero-b6" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="hero-b18" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <clipPath id="hero-profile-clip">
          <path d="M748 440 A267 267 0 0 0 1282 440 L1282 30 L748 30 Z" />
        </clipPath>
        <linearGradient id="hero-profile-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.9" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.5" />
        </linearGradient>
        <mask id="hero-profile-mask" maskUnits="userSpaceOnUse" x="700" y="20" width="630" height="720">
          <rect x="700" y="20" width="630" height="720" fill="url(#hero-profile-fade)" />
        </mask>
      </defs>

      {/* back half of the rings */}
      <g fill="none" stroke="url(#hero-ring)" strokeWidth="3" strokeLinecap="round" opacity=".7">
        <path d="M598 421C590 365 760 318 930 316" />
        <path d="M1130 322C1260 335 1362 366 1354 405" />
      </g>

      {/* orb */}
      <g mask="url(#hero-mask)">
        <circle cx="1015" cy="440" r="270" fill="#a583ff" opacity=".65" filter="url(#hero-b18)" />
        <circle cx="1015" cy="440" r="267" fill="url(#hero-orb)" />
        <circle cx="1015" cy="440" r="250" fill="none" stroke="#9a6cff" strokeWidth="30" opacity=".5" filter="url(#hero-b18)" />
        <circle cx="1015" cy="440" r="267" fill="none" stroke="#eee8ff" strokeWidth="2.5" opacity=".85" />
      </g>

      {/* orbiting cubes */}
      {cubeSizes.map((s, i) => (
        <Orbiter key={i} time={time} orbit={CUBE_ORBIT} index={i} total={cubeSizes.length}>
          <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s / 4} fill="#46dcff" opacity=".55" />
        </Orbiter>
      ))}

      {/* orbiting sparks */}
      {sparkSizes.map((s, i) => (
        <Orbiter key={i} time={time} orbit={SPARK_ORBIT} index={i} total={sparkSizes.length}>
          <motion.path
            d={`M0 ${-s}Q0 0 ${s} 0Q0 0 0 ${s}Q0 0 ${-s} 0Q0 0 0 ${-s}Z`}
            fill="#fff"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.3 }}
          />
        </Orbiter>
      ))}

      {/* orbiting icons and code window */}
      {orbitItems.map((item, i) => (
        <Orbiter key={i} time={time} orbit={MAIN_ORBIT} index={i} total={orbitItems.length}>
          {item.window ? <CodeWindow /> : <IconTile icon={item.icon} color={item.color} />}
        </Orbiter>
      ))}

      {/* profile image centered inside the orb, in front of the orbiting items */}
      <g clipPath="url(#hero-profile-clip)">
        <image
          href="/profile.png"
          x="4"
          y="-32"
          width="1366"
          height="769"
          preserveAspectRatio="xMidYMid slice"
          mask="url(#hero-profile-mask)"
        />
      </g>

      <ellipse cx="900" cy="640" rx="170" ry="100" fill="#9a62ff" opacity=".2" filter="url(#hero-b18)" />

      {/* front half of the rings */}
      <g fill="none" stroke="url(#hero-ring)" strokeLinecap="round">
        <path d={`${ringA} ${ringB}`} strokeWidth="12" opacity=".8" filter="url(#hero-b6)" />
        <path d={ringA} strokeWidth="3" />
        <path d={ringB} strokeWidth="4.5" />
        <path d="M655 592C654 560 690 538 745 522" strokeWidth="3" opacity=".8" />
      </g>

    </svg>
  )
}