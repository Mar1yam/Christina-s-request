import { useState } from 'react'
import type { FormEvent } from 'react'
import { site } from '../data/site'

const eventTypes = [
  'Private dining',
  'Catering / buffet',
  'Grazing table or boards',
  'Pasta, sauces & à la carte',
  'Holiday or seasonal menu',
  'Something else',
]

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'email'

/**
 * HOW THIS FORM SENDS (read before launch):
 *  - If VITE_FORM_ENDPOINT is set at build time, the form POSTs JSON there (works with Formspree, Web3Forms-style
 *    endpoints that accept JSON). It only says "sent" when that endpoint answers with a 2xx response.
 *  - If it is NOT set, nothing is sent from the site. Instead the visitor's email app opens with the message
 *    pre-written to the business email, and the page says so honestly.
 * The integration has not been configured or tested yet.
 */
const endpoint = import.meta.env.VITE_FORM_ENDPOINT

const field =
  'w-full border-0 border-b border-cream/30 bg-transparent px-0 py-3 text-base text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none focus:ring-0'
const label = 'mb-1 block text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold'

export function InquiryForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    if (data.company) return // honeypot: real visitors never see this field

    if (!endpoint) {
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone && `Phone: ${data.phone}`,
        `Looking for: ${data.type}`,
        data.date && `Date: ${data.date}`,
        data.guests && `Guests: ${data.guests}`,
        data.location && `Location: ${data.location}`,
        '',
        data.details,
      ]
        .filter((l) => l !== '' && l !== undefined && l !== false)
        .join('\n')
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Inquiry: ${data.type}`)}&body=${encodeURIComponent(body)}`
      setStatus('email')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>
        <label htmlFor="f-name" className={label}>Name</label>
        <input id="f-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-email" className={label}>Email</label>
        <input id="f-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className={label}>Phone <span className="normal-case tracking-normal text-cream/40">(optional)</span></label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <div>
        <label htmlFor="f-type" className={label}>What are you planning?</label>
        <select id="f-type" name="type" required defaultValue="" className={`${field} [&>option]:bg-charcoal`}>
          <option value="" disabled>Choose one</option>
          {eventTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-date" className={label}>Event date <span className="normal-case tracking-normal text-cream/40">(optional)</span></label>
        <input id="f-date" name="date" type="date" className={`${field} [color-scheme:dark]`} />
      </div>
      <div>
        <label htmlFor="f-guests" className={label}>Guests <span className="normal-case tracking-normal text-cream/40">(approx.)</span></label>
        <input id="f-guests" name="guests" inputMode="numeric" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-location" className={label}>Event location <span className="normal-case tracking-normal text-cream/40">(city)</span></label>
        <input id="f-location" name="location" autoComplete="address-level2" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-details" className={label}>Tell us about it</label>
        <textarea
          id="f-details"
          name="details"
          rows={4}
          required
          placeholder="Occasion, dishes you have in mind, allergies or dietary needs"
          className={`${field} resize-y`}
        />
      </div>

      {/* honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center justify-center bg-gold px-10 py-4 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-ink transition-colors duration-500 hover:bg-gold-soft disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : endpoint ? 'Send Inquiry' : 'Compose Email'}
        </button>
        <div role="status" aria-live="polite" className="mt-6 text-sm leading-relaxed text-cream/80">
          {status === 'sent' && <p>Thank you. Your inquiry was sent.</p>}
          {status === 'email' && (
            <p>
              Your email app should open with your message ready to send. Nothing is sent until you press send there. If it does not open, email{' '}
              <a className="text-gold underline" href={`mailto:${site.email}`}>{site.email}</a> or call{' '}
              <a className="text-gold underline" href={site.phoneHref}>{site.phone}</a>.
            </p>
          )}
          {status === 'error' && (
            <p>
              Something went wrong and your inquiry was not sent. Please email{' '}
              <a className="text-gold underline" href={`mailto:${site.email}`}>{site.email}</a> or call{' '}
              <a className="text-gold underline" href={site.phoneHref}>{site.phone}</a>.
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
