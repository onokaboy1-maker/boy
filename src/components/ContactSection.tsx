import { FormEvent, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/profile';
import { PageUrlLine } from './PageUrlLine';
import { QrCodeCard } from './QrCodeCard';

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  service: 'Public Relations & Media Strategy',
  message: '',
};

function SocialIcon({ label }: { label: string }) {
  const lower = label.toLowerCase();
  if (lower.includes('email')) return <Mail className="h-4 w-4" aria-hidden="true" />;
  if (lower.includes('phone')) return <Phone className="h-4 w-4" aria-hidden="true" />;
  if (lower.includes('linkedin')) return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  if (lower.includes('instagram')) return <Instagram className="h-4 w-4" aria-hidden="true" />;
  return <Globe className="h-4 w-4" aria-hidden="true" />;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Inquiry: ${form.service} — ${form.name || 'New Client'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please share a brief note about your project or event.');
      return;
    }

    setStatus('submitting');

    // If user configures VITE_FORMSPREE_ENDPOINT in Vercel, submit directly via Formspree.
    if (PROFILE.formspreeEndpoint) {
      try {
        const res = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
        setStatus('sent');
        return;
      } catch {
        setStatus('idle');
        setError(
          'Could not send automatically right now. Please use the email button below to reach me directly.'
        );
        return;
      }
    }

    // Zero-backend static confirmation state ready to launch directly in user's email client
    await new Promise((resolve) => setTimeout(resolve, 250));
    setStatus('sent');
  };

  return (
    <footer id="contact" className="no-print bg-[#0D261D] text-white">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-12 lg:px-8 lg:pt-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Details & Social Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37]">
                Start a Conversation
              </p>
              <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Let us shape your next campaign, brand, or event.
              </h2>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-white/75">
                {PROFILE.availability}. Reach out via the form or connect directly using the links below.
              </p>

              {/* Direct Email & Phone Details */}
              <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-white transition-colors hover:text-[#D4AF37] break-all"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#D4AF37]/40 px-3 text-xs font-medium text-[#D4AF37] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="text-sm font-medium text-white tabular-nums transition-colors hover:text-[#D4AF37]"
                  >
                    {PROFILE.phone}
                  </a>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#D4AF37]/40 px-3 text-xs font-medium text-[#D4AF37] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37]">
                Connect Across Platforms
              </h3>
              <ul className="mt-4 divide-y divide-white/10">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith('mailto:') || link.href.startsWith('tel:')
                          ? undefined
                          : '_blank'
                      }
                      rel={
                        link.href.startsWith('mailto:') || link.href.startsWith('tel:')
                          ? undefined
                          : 'noopener noreferrer'
                      }
                      className="group flex items-center justify-between py-3 text-sm text-white/85 transition-colors hover:text-[#D4AF37]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="text-[#D4AF37]/90">
                          <SocialIcon label={link.label} />
                        </span>
                        <span className="font-medium">{link.label}</span>
                        <span className="hidden text-xs text-white/50 sm:inline">
                          {link.handle}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white/45 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4AF37]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-white/12 bg-[#133428] p-7 sm:p-10">
              {status === 'sent' ? (
                <div className="py-8 animate-fade-in">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#D4AF37] text-[#0D261D]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-white">
                    Inquiry prepared for {PROFILE.fullName}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    Thank you, {form.name}.{' '}
                    {PROFILE.formspreeEndpoint
                      ? 'Your message has been delivered and I will respond promptly.'
                      : 'Click below to send this note straight from your email app, or copy the address beside this form.'}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {!PROFILE.formspreeEndpoint && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-6 text-sm font-semibold text-[#0D261D] transition-colors hover:bg-[#E0BF55]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setStatus('idle');
                      }}
                      className="inline-flex h-11 items-center justify-center rounded-sm border border-white/25 px-5 text-sm font-medium text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-wide text-white/85"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Jane Mwangi"
                        className="mt-2 h-11 w-full rounded-sm border border-white/20 bg-[#0D261D] px-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold tracking-wide text-white/85"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@organization.com"
                        className="mt-2 h-11 w-full rounded-sm border border-white/20 bg-[#0D261D] px-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold tracking-wide text-white/85"
                    >
                      How Can I Help?
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="mt-2 h-11 w-full rounded-sm border border-white/20 bg-[#0D261D] px-4 text-sm text-white transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    >
                      <option value="Public Relations & Media Strategy">
                        Public Relations & Media Strategy
                      </option>
                      <option value="Graphic Design & Visual Identity">
                        Graphic Design & Visual Identity
                      </option>
                      <option value="Event Management & Planning">
                        Event Management & Planning
                      </option>
                      <option value="Retainer / Multi-Discipline Advisory">
                        Retainer / Multi-Discipline Advisory
                      </option>
                      <option value="Speaking / Collaboration">
                        Speaking / Collaboration
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-wide text-white/85"
                    >
                      Project or Event Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Share your goals, timeline, or event dates..."
                      className="mt-2 w-full resize-y rounded-sm border border-white/20 bg-[#0D261D] p-4 text-sm leading-relaxed text-white placeholder:text-white/40 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-sm border border-[#D4AF37]/50 bg-[#0D261D] px-4 py-3 text-xs font-medium text-[#E0BF55]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-7 text-sm font-semibold text-[#0D261D] transition-colors hover:bg-[#E0BF55] disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {status === 'submitting' ? 'Preparing...' : 'Send Message'}
                      </span>
                    </button>

                    <a
                      href={buildMailtoHref()}
                      className="inline-flex h-12 items-center justify-center text-xs font-medium text-white/75 underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#D4AF37] hover:decoration-[#D4AF37]"
                    >
                      Email directly instead
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Printable QR Code Card */}
        <QrCodeCard />

        {/* Minimal Footer Bottom */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#services" className="hover:text-[#D4AF37] transition-colors">
              Services
            </a>
            <a href="#portfolio" className="hover:text-[#D4AF37] transition-colors">
              Portfolio
            </a>
            <a href="#leadership" className="hover:text-[#D4AF37] transition-colors">
              Leadership
            </a>
            <a href="#resume" className="hover:text-[#D4AF37] transition-colors">
              Resume
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 text-[#D4AF37] hover:text-white transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <PageUrlLine section="contact" tone="dark" className="mt-6" />
      </div>
    </footer>
  );
}
