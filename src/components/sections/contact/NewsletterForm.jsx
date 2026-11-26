import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { site } from '../../../data/site'
import { submitForm } from '../../../lib/submitForm'

const schema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  website: z.string().max(0).optional(),
})

export function NewsletterForm() {
  const [status, setStatus] = useState('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: { email: '', website: '' },
  })

  const onSubmit = async (values) => {
    setStatus('sending')
    try {
      await submitForm({ ...values, source: 'newsletter' })
      reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label className="sr-only" htmlFor="footer-email">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        autoComplete="email"
        placeholder="Your email address"
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? 'footer-email-error' : undefined}
        className="min-w-0 flex-1 border border-white/15 bg-transparent px-4 py-3 text-sm text-paper placeholder:text-paper/65 focus:border-teal"
        {...register('email')}
      />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="footer-website">Website</label>
        <input id="footer-website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-full border border-accent bg-accent px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-[#ff7445] disabled:opacity-70"
      >
        {status === 'sending' ? 'Joining...' : status === 'success' ? 'Joined' : 'Join the list'}
      </button>
      <p id="footer-email-error" role="alert" className="text-xs text-accent sm:col-span-2">
        {errors.email?.message ?? (status === 'error' ? 'Please try again or email us directly.' : '')}
      </p>
      <p aria-live="polite" className="text-xs text-teal sm:col-span-2">
        {status === 'success' ? site.contact.newsletter.success : ''}
      </p>
    </form>
  )
}

export default NewsletterForm
