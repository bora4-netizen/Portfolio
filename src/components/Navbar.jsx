import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Eye } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { useTheme } from '../hooks/useTheme'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [cvOpen, setCvOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.4
      let current = 'home'
      for (const link of links) {
        const section = document.getElementById(link.href.slice(1))
        if (section && section.offsetTop <= marker) current = link.href.slice(1)
      }
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!cvOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCvOpen(false)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [cvOpen])

  return (
    <>
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3 font-['Nunito']`}
    >
      <nav className="w-full max-w-6xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl bg-white/95 dark:bg-[#0b0f26]/85 backdrop-blur-md shadow-sm">
        <a href="#home" className="flex shrink-0 items-center gap-3 lg:gap-[19px]">
          <img
            src="/profile.png"
            alt="Bora Chork logo"
            className="h-10 w-10 origin-right scale-[1.3] rounded-xl object-cover object-right shadow-sm lg:h-11 lg:w-11"
          />
          <span className="text-xl font-extrabold text-[#0b0f26] dark:text-[#f1f3ff] lg:text-[23px]">
            Bora.
          </span>
        </a>

        <ul className="ml-8 hidden items-center gap-6 lg:ml-[7.5vw] lg:flex xl:ml-[8.5vw] xl:gap-8">
          {links.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative inline-block px-1 py-2 text-[15px] transition-colors lg:text-base ${
                    isActive
                      ? 'hd-nav-active font-extrabold'
                      : 'font-medium'
                  }`}
                  style={{ color: isDark ? '#ffffff' : '#0b0f26' }}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setCvOpen(true)}
            className="hidden h-[41px] items-center gap-2 rounded-full px-6 text-[15px] font-bold text-white shadow-[0_10px_22px_rgba(90,90,230,0.28)] transition-transform hover:-translate-y-0.5 md:flex"
            style={{
              background:
                'linear-gradient(90deg,#7c3cf5 0%,#3b82f6 50%,#0ccff0 100%)',
            }}
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            View CV
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full bg-[#788cd2]/15 text-[#0e1646] transition-colors hover:bg-[#788cd2]/25 dark:text-[#f1f3ff] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-4 top-[84px] origin-top lg:hidden"
          >
            <div className="rounded-3xl border border-[#0e1646]/10 bg-[#f9f8fe]/95 p-4 shadow-[0_24px_60px_-24px_rgba(14,22,70,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b0f26]/95">
              <ul className="flex flex-col">
                {links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-semibold transition-colors hover:bg-[#7c3cf5]/8"
                      style={{ color: isDark ? '#ffffff' : '#0b0f26' }}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
                <li className="mt-2 px-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false)
                      setCvOpen(true)
                    }}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-white shadow-[0_10px_22px_rgba(90,90,230,0.28)]"
                    style={{
                      background:
                        'linear-gradient(90deg,#7c3cf5 0%,#3b82f6 50%,#0ccff0 100%)',
                    }}
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    View CV
                  </button>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.header>
      <AnimatePresence>
        {cvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm sm:p-4"
            onClick={() => setCvOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-hairline bg-card shadow-soft sm:h-[85vh] sm:rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-hairline px-4 py-3 sm:px-6">
                <h2 className="text-sm font-semibold text-ink sm:text-base">CV</h2>
                <button
                  type="button"
                  aria-label="Close CV"
                  onClick={() => setCvOpen(false)}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <iframe
                src="/CV.pdf"
                title="Bora Chork CV"
                className="min-h-0 w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
