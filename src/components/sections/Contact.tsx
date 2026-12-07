import { useState } from 'react'
import { Mail, Send, AlertCircle, CheckCircle, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { socialLinks, email } from '@/data/social'
import { cn } from '@/lib/utils'

const FORM_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || ''

interface FormData {
  name: string
  email: string
  company: string
  type: string
  message: string
}

const INQUIRY_TYPES = [
  'Solutions Architecture Consulting',
  'AI & Business Process Automation',
  'Enterprise System Integration',
  'HR Technology Consulting',
  'Digital Transformation',
  'Product Design & UI/UX',
  'Technical Strategy & Pre-Sales',
  'Other',
]

export function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    type: '',
    message: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Honeypot field for spam protection (hidden from users)
  const [honeypot, setHoneypot] = useState('')

  const validate = () => {
    const next: Partial<Record<keyof FormData, string>> = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email address'
    if (!form.message.trim()) next.message = 'Message is required'
    if (form.message.trim().length < 10)
      next.message = 'Please provide a bit more detail (min. 10 characters)'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (k: keyof FormData, v: string) => {
    setForm((prev) => ({ ...prev, [k]: v }))
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    if (honeypot) {
      // Honeypot filled → likely a bot; silently succeed
      setStatus('success')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      if (FORM_ENDPOINT) {
        await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, honeypot }),
        })
      } else {
        // No backend configured: fallback to mailto
        const subject = encodeURIComponent(`Portfolio Inquiry: ${form.type}`)
        const body = encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nType: ${form.type}\n\n${form.message}`,
        )
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
      }
      setStatus('success')
      setForm({ name: '', email: '', company: '', type: '', message: '' })
    } catch {
      setStatus('error')
      setErrorMessage("Couldn't send your message. Please email us directly.")
    }
  }

  return (
    <section id="contact" className="relative pt-[var(--section)] pb-[var(--section)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <div className="mb-8">
              <h2 className="text-h1 font-heading font-bold text-text-primary mb-4 leading-tight">
                Let&rsquo;s Connect
              </h2>
              <p className="text-text-secondary leading-relaxed max-w-xs">
                Open to project collaborations, architecture consulting, and
                design partnerships. Based in Manila — available globally.
              </p>
            </div>

            <div className="space-y-5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex items-center gap-3 text-sm text-text-secondary hover:text-text-primary transition-colors',
                    s.url.startsWith('mailto') ? 'underline underline-offset-2' : '',
                  )}
                >
                  {s.icon === 'Mail' && <Mail className="w-4 h-4 flex-shrink-0" />}
                  {s.icon === 'Github' && (
                    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-1.21 1.584-4.027 1.584-4.027-1.083-1.168-1.737-1.168-2.041-.048-.803-.063-1.595-.063-1.595-1.41-1.132-.391-1.04-.391-1.04 1.292.084 2.237 1.023 2.237 1.023 1.195 1.486 3.445 1.486 3.445 1.495.066 1.947.384 2.382.943.58-.09 1.07-.168 1.78-.204 3.868-.496 7.466-2.196 7.466-10.442 0-2.337-.631-4.245-1.678-5.896-.32-.374-.788-1.09-.154-1.221.612-.108 1.004.326 1.438.598 1.195.339 1.584.512 1.584.512 1.269 0 2.041.658 1.955.877.749.552 1.004 1.292.924 1.784.158.292.253.723.158 1.323-.693-.06-1.435-.102-2.167-.172-.49-.04-1.028-.082-1.625-.134-.675-.056-1.395-.122-2.041-.212-.646-.09-1.33-.18-1.78-.204-.45-.023-.949-.044-1.514-.082-.565-.038-1.077-.087-1.514-.082-1.435 0-2.041.658-2.041.658-.45-.302-.79-.87-.391-1.04a1.55 1.55 0 0 1 1.04-1.04c.847 0 1.43.481 1.514 1.04.095.595-.076 1.221-.391 1.04-.385-.092-.731-.178-1.077-.272-1.35-.084-2.237-.369-2.237-.369 0-1.01-.254-1.784-.512-2.382.258-.083.584-.158.943-.236-.359-.063-.693-.134-.943-.236-2.597.228-4.39 2.296-4.39 4.807 0 1.254.268 2.438.786 3.445.326.495.631 1.168.834 1.842-.326-.023-.644-.056-.943-.134-.299-.079-.512-.168-.732-.262.475.006.967.023 1.514.082 1.095 0 2.195.056 3.295.228.612.108 1.221.204 1.842.299-.894.631-1.495 1.486-1.495 2.382 0 .905.262 1.678.731 2.296-.326.236-.565.535-.693.943.134.407.262.79.475 1.04.213.254.436.535.646.828.061.093.118.193.18.293.125.202.245.407.372.612.099.161.197.324.299.485.102.161.204.322.306.483.102.161.204.322.306.483 1.048 1.678 2.613 2.949 4.461 2.949.204 0 .407-.023.612-.047.204-.024.407-.056.612-.092.204-.036.407-.08.612-.125.204-.044.407-.096.612-.148.204-.052.407-.111.612-.17.204-.059.407-.125.612-.188.204-.064.407-.134.612-.202.204-.068.407-.141.612-.218.204-.074.407-.154.612-.234.204-.08.407-.168.612-.256.204-.088.407-.184.612-.276.204-.092.407-.204.612-.298.204-.1.407-.225.612-.327.204-.104.407-.247.612-.356.204-.112.407-.273.612-.404.204-.128.407-.283.612-.384.204-.148.407-.336.612-.446.204-.164.407-.372.612-.508.204-.18.407-.404.612-.508 1.048 1.678 2.613 2.949 4.461 2.949.204 0 .407-.023.612-.047.204-.024.407-.056.612-.092.204-.036.407-.08.612-.125.204-.044.407-.096.612-.148.204-.052.407-.111.612-.17.204-.059.407-.125.612-.188.204-.064.407-.134.612-.202.204-.068.407-.141.612-.218.204-.074.407-.154.612-.234.204-.08.407-.168.612-.256.204-.088.407-.184.612-.276.204-.092.407-.204.612-.298.204-.1.407-.225.612-.327.204-.104.407-.247.612-.356.204-.112.407-.273.612-.404.204-.128.407-.283.612-.384.204-.148.407-.336.612-.446.204-.164.407-.372.612-.508.204-.18.407-.404.612-.508L20 12c0-1.105-.9-2-2-2H4c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-8c0-1.1-.9-2-2-2z"/>
                    </svg>
                  )}
                  {s.icon === 'MapPin' && <MapPin className="w-4 h-4 flex-shrink-0" />}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-card border border-white/6 rounded-card p-8 md:p-12 shadow-soft">
            <h3 className="font-heading font-bold text-text-primary mb-2">Send a Message</h3>
            <p className="text-text-secondary text-sm mb-8">
              I typically respond within 1–2 business days.
            </p>

            {status === 'success' ? (
              <div className="rounded-lg bg-success/10 border border-success/20 p-6 flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-text-primary mb-1">
                    Message sent
                  </h4>
                  <p className="text-text-secondary text-sm">
                    Thank you — I&rsquo;ll get back to you shortly.
                  </p>
                </div>
              </div>
            ) : status === 'error' ? (
              <div className="rounded-lg bg-red-900/20 border border-red-500/30 p-6 flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-text-primary mb-1">
                    Delivery issue
                  </h4>
                  <p className="text-text-secondary text-sm">
                    {errorMessage || 'Please try again or email directly.'}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot — hidden */}
                <input
                  type="text"
                  name="honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field
                    label="Full Name"
                    id="name"
                    value={form.name}
                    onChange={(v) => handleChange('name', v)}
                    error={errors.name}
                    required
                  />
                  <Field
                    label="Email Address"
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(v) => handleChange('email', v)}
                    error={errors.email}
                    required
                  />
                </div>

                <Field
                  label="Company / Organisation"
                  id="company"
                  value={form.company}
                  onChange={(v) => handleChange('company', v)}
                  error={errors.company}
                />

                <Field
                  label="Inquiry Type"
                  id="type"
                  as="select"
                  value={form.type}
                  onChange={(v) => handleChange('type', v)}
                  error={errors.type}
                >
                  <option value="">Select an inquiry type</option>
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Field>

                <Field
                  label="Message"
                  id="message"
                  as="textarea"
                  rows={5}
                  value={form.message}
                  onChange={(v) => handleChange('message', v)}
                  error={errors.message}
                  required
                />

                <Button
                  type="submit"
                  variant="default"
                  disabled={status === 'submitting'}
                  className="w-full md:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Send className="w-4 h-4 mr-2 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" /> Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

interface FieldProps {
  label: string
  id: string
  value: string
  onChange: (v: string) => void
  error?: string
  required?: boolean
  type?: string
  as?: 'input' | 'select' | 'textarea'
  rows?: number
  children?: React.ReactNode
}

function Field({
  label,
  id,
  value,
  onChange,
  error,
  required = false,
  type = 'text',
  as = 'input',
  rows,
  children,
}: FieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-sm font-heading font-medium text-text-primary"
      >
        {label}{required && <span className="text-accent ml-1" aria-hidden="true">*</span>}
      </label>
      {as === 'select' ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'w-full px-4 py-3 rounded-button bg-white/5 border border-white/6 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors',
            error && 'border-red-500/50',
          )}
        >
          {children}
        </select>
      ) : as === 'textarea' ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          className={cn(
            'w-full px-4 py-3 rounded-button bg-white/5 border border-white/6 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors',
            error && 'border-red-500/50',
          )}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'w-full px-4 py-3 rounded-button bg-white/5 border border-white/6 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors',
            error && 'border-red-500/50',
          )}
        />
      )}
      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  )
}
