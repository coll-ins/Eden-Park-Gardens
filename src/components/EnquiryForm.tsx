import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { eventTypes, siteConfig } from '../data/site'

type FormKind = 'event' | 'stay' | 'general'

const today = new Date().toISOString().slice(0, 10)

function isKenyanMobile(value: string) {
  return /^(?:\+?254|0)(?:7|1)\d{8}$/.test(value.replace(/[\s()-]/g, ''))
}

export function EnquiryForm({
  kind,
  title,
}: {
  kind: FormKind
  title: string
}) {
  const [message, setMessage] = useState('')
  const [checkIn, setCheckIn] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const phone = String(data.get('phone') ?? '')
    const phoneField = form.elements.namedItem('phone') as HTMLInputElement | null
    if (phoneField) {
      phoneField.setCustomValidity(
        isKenyanMobile(phone) ? '' : 'Enter a Kenyan mobile number, such as 0712 345 678.',
      )
      if (!phoneField.reportValidity()) return
    }
    if (kind === 'stay') {
      const departure = String(data.get('checkOut') ?? '')
      if (!checkIn || !departure || departure <= checkIn) {
        setMessage('Choose a check-out date after your check-in date.')
        return
      }
    }
    setMessage(
      kind === 'stay'
        ? 'This is a demonstration stay enquiry. No booking has been made and nothing was sent.'
        : kind === 'event'
          ? 'This is a demonstration enquiry. No reservation has been made and nothing was sent.'
          : 'This is a demonstration enquiry. Nothing was sent to Eden Park Gardens.',
    )
    form.reset()
    setCheckIn('')
  }

  return (
    <form className="enquiry-form" id="enquiry" onSubmit={submit}>
      <div className="form-heading">
        <p className="eyebrow">Enquiries are simulated</p>
        <h2>{title}</h2>
        <p>Complete this form to preview the enquiry flow. It will not contact the business.</p>
      </div>
      <div className="form-grid">
        <label>
          Full name
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          Phone number
          <input
            autoComplete="tel"
            inputMode="tel"
            name="phone"
            onInput={(event) => event.currentTarget.setCustomValidity('')}
            placeholder="0712 345 678"
            required
            type="tel"
          />
        </label>
        <label>
          Email address
          <input autoComplete="email" name="email" required type="email" />
        </label>

        {kind === 'event' && (
          <>
            <label>
              Event type
              <select name="eventType" required defaultValue="">
                <option disabled value="">Choose an event</option>
                {eventTypes.map((eventType) => <option key={eventType}>{eventType}</option>)}
              </select>
            </label>
            <label>
              Preferred event date
              <input min={today} name="eventDate" required type="date" />
            </label>
            <label>
              Estimated guests
              <input min="1" name="guests" required type="number" />
            </label>
            <label>
              Preferred setup
              <select name="setup" required defaultValue="">
                <option disabled value="">Choose a setup</option>
                <option>Outdoor lawn</option>
                <option>Garden dining</option>
                <option>Not sure yet</option>
              </select>
            </label>
            <label>
              Catering requirements
              <select name="catering" required defaultValue="">
                <option disabled value="">Choose an option</option>
                <option>Interested in catering</option>
                <option>Venue only</option>
                <option>Discuss options</option>
              </select>
            </label>
          </>
        )}

        {kind === 'stay' && (
          <>
            <label>
              Check-in date
              <input
                min={today}
                name="checkIn"
                onChange={(event) => setCheckIn(event.target.value)}
                required
                type="date"
                value={checkIn}
              />
            </label>
            <label>
              Check-out date
              <input min={checkIn || today} name="checkOut" required type="date" />
            </label>
            <label>
              Number of guests
              <input min="1" name="guests" required type="number" />
            </label>
          </>
        )}

        <label className="field-wide">
          {kind === 'event' ? 'Additional information' : 'What would you like to ask?'}
          <textarea name="details" rows={4} />
        </label>
      </div>
      <p className="form-disclaimer">{siteConfig.demoEnabled && siteConfig.demoNotice}.</p>
      <button className="button button-dark" type="submit">
        {kind === 'event' ? 'Submit event enquiry' : kind === 'stay' ? 'Send stay enquiry' : 'Send enquiry'}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
      {message && (
        <p className="form-message" role="status" aria-live="polite">
          {message}
        </p>
      )}
    </form>
  )
}
