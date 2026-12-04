import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: Github, href: 'https://github.com/borachork', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/borachork', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@borachork.dev', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-surface">
      <div className="container-px py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left flex items-center gap-2.5 md:flex-col md:items-start md:gap-1">
            <img
              src="/profile.png"
              alt="Bora Chork logo"
              className="h-8 w-8 rounded-lg object-cover object-position-right md:h-10 md:w-10"
            />
            <a href="#home" className="font-display text-xl font-bold">
              Bora<span className="gradient-text"> Chork</span>
            </a>
            <p className="mt-1 text-sm text-muted md:mt-0">Full-Stack Developer</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-hairline bg-ink/5 text-muted transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Bora Chork. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}