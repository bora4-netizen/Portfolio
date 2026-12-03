import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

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

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 font-['Nunito'] transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#0e1646]/10 bg-[#f9f8fe]/80 shadow-[0_18px_50px_-32px_rgba(14,22,70,0.55)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b0f26]/80'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="flex h-[74px] w-full items-center px-5 sm:px-8 lg:h-[94px] lg:px-[5.95vw]">
        <a href="#home" className="flex shrink-0 items-center gap-3 lg:gap-[19px]">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(135deg,#8b3cf7,#2f8cf5_55%,#0cd3ee)] text-2xl font-black text-white shadow-[0_10px_24px_-10px_rgba(80,70,220,0.65)] lg:h-[46px] lg:w-[47px] lg:text-3xl">
            B
          </span>
          <span className="text-xl font-extrabold text-[#0e1646] dark:text-[#f1f3ff] lg:text-[23px]">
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
                      ? 'hd-nav-active font-extrabold text-[#0e1646] dark:text-white'
                      : 'font-medium text-[#3b4266] hover:text-[#6d4df6] dark:text-[#bcc2e6] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <a
            href="#contact"
            className="hidden h-[41px] items-center gap-2 rounded-full px-6 text-[15px] font-bold text-white shadow-[0_10px_22px_rgba(90,90,230,0.28)] transition-transform hover:-translate-y-0.5 md:flex"
            style={{
              background:
                'linear-gradient(90deg,#7c3cf5 0%,#3b82f6 50%,#0ccff0 100%)',
            }}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>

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
                      className="block rounded-xl px-4 py-3 text-base font-semibold text-[#0e1646] transition-colors hover:bg-[#7c3cf5]/8 hover:text-[#6d4df6] dark:text-[#f1f3ff]"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
                <li className="mt-2 px-2">
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-white shadow-[0_10px_22px_rgba(90,90,230,0.28)]"
                    style={{
                      background:
                        'linear-gradient(90deg,#7c3cf5 0%,#3b82f6 50%,#0ccff0 100%)',
                    }}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
