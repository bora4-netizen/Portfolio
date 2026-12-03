import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  Send,
  CheckCircle2,
  MapPin,
} from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Button from '../components/Button'
import { fadeUp, viewportOnce } from '../lib/animations'

const socials = [
  { icon: Github, href: 'https://github.com/borachork', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/borachork', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@borachork.dev', label: 'Email' },
]

const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  if (!values.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }
  return errors
}

const fieldBase =
  'w-full rounded-xl border bg-ink/[0.03] px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-all duration-300'

export default function Contact() {
  const [values, setValues] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate({ ...values, [name]: value })[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    setTimeout(() => {
      setStatus('success')
      setValues(initialForm)
      setTouched({})
      setErrors({})
      setTimeout(() => setStatus('idle'), 4000)
    }, 1200)
  }

  const fieldClass = (name) =>
    `${fieldBase} ${
      errors[name]
        ? 'border-rose-500/60 focus:border-rose-500 focus:shadow-[0_0_0_3px_rgba(244,63,94,0.15)]'
        : 'border-hairline focus:border-primary/60 focus:shadow-[0_0_0_3px_rgba(139,92,246,0.15)]'
    }`

  return (
    <section id="contact" className="section-pad relative bg-surface">
      <div className="pointer-events-none absolute right-1/4 top-10 h-72 w-72 rounded-full bg-secondary/10 blur-[140px]" />

      <div className="container-px">
        <SectionTitle
          eyebrow="Contact"
          title="Let's build something"
          highlight="great together."
          description="Have a project in mind or just want to say hello? My inbox is always open."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* left */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="card-surface flex flex-col justify-between gap-8 p-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-ink">
                Start a conversation
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                I&apos;m currently available for freelance work and full-time
                opportunities. Tell me about your idea and I&apos;ll get back to
                you within a day or two.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@borachork.dev"
                className="group flex items-center gap-3 text-ink/85 transition-colors hover:text-primary"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-ink/5 text-secondary transition-colors group-hover:text-primary">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted">
                    Email
                  </span>
                  hello@borachork.dev
                </span>
              </a>
              <div className="flex items-center gap-3 text-ink/85">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-ink/5 text-secondary">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted">
                    Location
                  </span>
                  Phnom Penh, Cambodia · Remote
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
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
            </div>
          </motion.div>

          {/* right form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="card-surface p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink/75">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    className={fieldClass('name')}
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 text-xs text-rose-500 dark:text-rose-400"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink/75">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@example.com"
                    className={fieldClass('email')}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 text-xs text-rose-500 dark:text-rose-400"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-ink/75">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="What's this about?"
                  className={fieldClass('subject')}
                />
                <AnimatePresence>
                  {errors.subject && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-1.5 text-xs text-rose-500 dark:text-rose-400"
                    >
                      {errors.subject}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink/75">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell me a little about your project..."
                  className={`${fieldClass('message')} resize-none`}
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-1.5 text-xs text-rose-500 dark:text-rose-400"
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <Button
                type="submit"
                size="lg"
                icon={Send}
                disabled={status === 'sending'}
                className="w-full sm:w-auto"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </Button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    Thanks! Your message has been sent. I&apos;ll be in touch soon.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}