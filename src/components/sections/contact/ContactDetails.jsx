import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../../../data/site'

function DetailCard({ icon: Icon, label, children }) {
  return (
    <div className="border-t border-white/10 py-6">
      <p className="eyebrow flex items-center gap-2 text-teal">
        <Icon size={14} strokeWidth={1.6} />
        {label}
      </p>
      <div className="mt-4 text-lg leading-relaxed text-paper/80">{children}</div>
    </div>
  )
}

export function ContactDetails() {
  const { contact } = site

  return (
    <div>
      <p className="eyebrow text-teal">Contact details</p>
      <h2 className="mt-6 max-w-[14ch] text-3xl leading-tight tracking-tight sm:text-4xl">
        Start with a conversation.
      </h2>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/60">
        Tell us the idea, the problem or the ambition. We will help you find the right next move.
      </p>

      <div className="mt-10">
        <DetailCard icon={Phone} label="Call us">
          <a href={contact.phoneHref} className="transition-colors hover:text-accent">
            {contact.phone}
          </a>
        </DetailCard>
        <DetailCard icon={Mail} label="Write to us">
          <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-accent">
            {contact.email}
          </a>
        </DetailCard>
        <DetailCard icon={MapPin} label="Visit us">
          <span>{contact.address.line1}</span>
          <br />
          <span>
            {contact.address.city}, {contact.address.postcode}
          </span>
        </DetailCard>
        <DetailCard icon={Clock3} label="Reply time">
          <ul className="space-y-1 text-sm">
            {contact.hours.map((hour) => (
              <li key={hour.label} className="flex justify-between gap-6">
                <span className="text-paper/65">{hour.label}</span>
                <span>{hour.value}</span>
              </li>
            ))}
          </ul>
        </DetailCard>
      </div>

      {contact.social.length > 0 && (
        <div className="mt-10">
          <p className="eyebrow text-paper/65">Follow along</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {contact.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/65 transition-colors hover:border-accent hover:text-accent"
                >
                  {item.label}
                  <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}


      <div className="mt-12 overflow-hidden border border-white/10">
        <iframe
          title="Map showing the e2e Cyber Solutions address in Birmingham"
          src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address.mapQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full grayscale"
        />
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address.mapQuery)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 border-t border-white/10 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/60 transition-colors hover:text-accent"
        >
          Open in Google Maps
          <ArrowUpRight size={13} />
        </a>
      </div>
    </div>
  )
}

export default ContactDetails
