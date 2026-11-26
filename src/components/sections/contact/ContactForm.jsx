import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { services } from '../../../data/services'
import { site } from '../../../data/site'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { submitForm } from '../../../lib/submitForm'
import { SubmitButton } from './SubmitButton'

const schema = z.object({
  name: z.string().trim().min(2, 'Please tell us your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(7, 'Please enter a phone number we can reach.'),
  company: z.string().trim().min(2, 'Please enter your company name.'),
  service: z.string().min(1, 'Please choose a service.'),
  budget: z.string().min(1, 'Please choose a budget range.'),
  message: z.string().trim().min(10, 'Please add a little more detail — at least 10 characters.'),
  consent: z.boolean().refine(Boolean, 'Please agree before sending your message.'),
  website: z.string().max(0).optional(),
})

const fieldLabels = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  company: 'Company',
  service: 'Service interested in',
  budget: 'Budget range',
  message: 'Message',
  consent: 'Consent',
}

const fieldClass = (hasError) =>
  `w-full border bg-transparent px-4 py-3.5 text-sm text-paper placeholder:text-paper/65 focus:ring-2 ${
    hasError ? 'border-accent focus:ring-accent' : 'border-white/15 focus:border-teal focus:ring-teal'
  }`

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-2 text-xs text-accent">
      {message}
    </p>
  )
}

export function ContactForm() {
  const reducedMotion = useReducedMotion()
  const [status, setStatus] = useState('idle')
  const [submitError, setSubmitError] = useState('')
  const [showSummary, setShowSummary] = useState(false)
  const summaryRef = useRef(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      budget: '',
      message: '',
      consent: false,
      website: '',
    },
  })

  const onSubmit = async (values) => {
    setSubmitError('')
    setShowSummary(false)
    setStatus('sending')
    try {
      await submitForm(values)
      setStatus('success')
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again or email us directly.')
      setStatus('error')
    }
  }

  const onInvalid = () => setShowSummary(true)
  const errorEntries = Object.entries(errors).filter(([name]) => name !== 'website')

  useEffect(() => {
    if (showSummary) summaryRef.current?.focus()
  }, [showSummary])

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'success' ? (
        <motion.div
          key="success"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="flex min-h-[560px] flex-col justify-center border border-teal/40 bg-teal/5 p-8 sm:p-12"
        >
          <CheckCircle2 size={42} strokeWidth={1.4} className="text-teal" />
          <h2 className="mt-8 text-3xl leading-tight tracking-tight sm:text-4xl">{site.contact.success.title}</h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper/60">{site.contact.success.body}</p>
          <button
            type="button"
            onClick={() => {
              reset()
              setStatus('idle')
            }}
            className="mt-10 self-start border-b border-accent pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 border border-white/10 bg-ink-soft/40 p-6 sm:p-9"
        >
          {showSummary && errorEntries.length > 0 && (
            <div
              ref={summaryRef}
              role="alert"
              aria-live="assertive"
              tabIndex={-1}
              className="border border-accent/50 bg-accent/5 p-4"
            >
              <p className="text-sm font-semibold text-accent">Please check the following before sending:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-paper/70">
                {errorEntries.map(([name, error]) => (
                  <li key={name}>
                    <a href={`#contact-${name}`} className="underline decoration-accent/60 underline-offset-4">
                      {fieldLabels[name] ?? name}: {error.message}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="eyebrow text-paper/65">
                Name
              </label>
              <input
                id="contact-name"
                autoComplete="name"
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`mt-3 ${fieldClass(Boolean(errors.name))}`}
                {...register('name')}
              />
              <FieldError id="contact-name-error" message={errors.name?.message} />
            </div>

            <div>
              <label htmlFor="contact-email" className="eyebrow text-paper/65">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`mt-3 ${fieldClass(Boolean(errors.email))}`}
                {...register('email')}
              />
              <FieldError id="contact-email-error" message={errors.email?.message} />
            </div>

            <div>
              <label htmlFor="contact-phone" className="eyebrow text-paper/65">
                Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                placeholder="0121 271 0369"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                className={`mt-3 ${fieldClass(Boolean(errors.phone))}`}
                {...register('phone')}
              />
              <FieldError id="contact-phone-error" message={errors.phone?.message} />
            </div>

            <div>
              <label htmlFor="contact-company" className="eyebrow text-paper/65">
                Company
              </label>
              <input
                id="contact-company"
                autoComplete="organization"
                placeholder="Company name"
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? 'contact-company-error' : undefined}
                className={`mt-3 ${fieldClass(Boolean(errors.company))}`}
                {...register('company')}
              />
              <FieldError id="contact-company-error" message={errors.company?.message} />
            </div>

            <div>
              <label htmlFor="contact-service" className="eyebrow text-paper/65">
                Service interested in
              </label>
              <select
                id="contact-service"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'contact-service-error' : undefined}
                className={`mt-3 ${fieldClass(Boolean(errors.service))}`}
                {...register('service')}
              >
                <option value="">Choose a service</option>
                {services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
              <FieldError id="contact-service-error" message={errors.service?.message} />
            </div>

            <div>
              <label htmlFor="contact-budget" className="eyebrow text-paper/65">
                Budget range
              </label>
              <select
                id="contact-budget"
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? 'contact-budget-error' : undefined}
                className={`mt-3 ${fieldClass(Boolean(errors.budget))}`}
                {...register('budget')}
              >
                <option value="">Choose a range</option>
                {site.contact.budgets.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
              <FieldError id="contact-budget-error" message={errors.budget?.message} />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="eyebrow text-paper/65">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={6}
              placeholder="Tell us what you are building and where you want to go..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`mt-3 resize-y ${fieldClass(Boolean(errors.message))}`}
              {...register('message')}
            />
            <FieldError id="contact-message-error" message={errors.message?.message} />
          </div>

          <div>
            <label htmlFor="contact-consent" className="flex items-start gap-3 text-sm leading-relaxed text-paper/60">
              <input
                id="contact-consent"
                type="checkbox"
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                className="mt-1 h-4 w-4 shrink-0 accent-accent"
                {...register('consent')}
              />
              <span>I agree that e2e Cyber Solutions can use these details to reply to my enquiry.</span>
            </label>
            <FieldError id="contact-consent-error" message={errors.consent?.message} />
          </div>

          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" tabIndex={-1} autoComplete="off" {...register('website')} />
          </div>

          {submitError && (
            <p role="alert" className="border border-accent/50 bg-accent/5 p-4 text-sm text-accent">
              {submitError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-6">
            <SubmitButton status={status}>Send message</SubmitButton>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
              We usually reply within one working day
            </span>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

export default ContactForm
