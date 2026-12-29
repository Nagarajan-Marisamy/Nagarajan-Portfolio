import { useState, type FormEvent } from 'react';
import {
  ArrowSquareOut,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  Globe,
  LinkedinLogo,
  PaperPlaneRight,
} from '@phosphor-icons/react';
import { portfolio } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';

type FormStatus = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBMIT_COOLDOWN_MS = 10_000;

function stripControlChars(value: string): string {
  return value.replace(/[\r\n\t\0-\x1F\x7F]+/g, ' ').trim();
}

interface ContactSectionProps {
  asSection?: boolean;
}

export function ContactSection({ asSection = false }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [lastSentAt, setLastSentAt] = useState(0);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const HeadingTag = asSection ? 'h2' : 'h1';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    // Silent drop for automated spam bots that fill hidden honeypot fields
    if (honeypot.trim()) {
      setStatus('sent');
      return;
    }

    const now = Date.now();
    if (lastSentAt && now - lastSentAt < SUBMIT_COOLDOWN_MS) {
      setStatus('error');
      setErrorMsg('Wait a few seconds before sending another message.');
      return;
    }

    const cleanName = stripControlChars(name).slice(0, 100);
    const cleanEmail = stripControlChars(email).slice(0, 150);
    const cleanMessage = message.trim().slice(0, 2000);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus('error');
      setErrorMsg('Enter your name, email address, and message to continue.');
      return;
    }

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setStatus('error');
      setErrorMsg('Enter a valid email address such as name@company.com.');
      return;
    }

    const endpoint = portfolio.contact.formEndpoint.trim();

    if (!endpoint) {
      const subject = encodeURIComponent(`Placement inquiry from ${cleanName}`);
      const body = encodeURIComponent(
        `${cleanMessage}\n\n${cleanName}\nReply to: ${cleanEmail}`
      );
      window.location.href = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`;
      setLastSentAt(now);
      setStatus('mailto');
      return;
    }

    try {
      setStatus('submitting');
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: cleanName, email: cleanEmail, message: cleanMessage }),
      });
      if (!res.ok) throw new Error('Request failed');
      setLastSentAt(Date.now());
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMsg('Message delivery failed. Copy the email address on the left and send directly.');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2.5 body-6 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:border-[var(--accent)] focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={asSection ? 'py-16 sm:py-24' : 'pt-28 pb-16 sm:pt-32 sm:pb-24'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="surface-card rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left: Direct channels */}
              <div className="min-w-0 lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <HeadingTag
                    id="contact-heading"
                    className="heading-3 section-gradient-text max-w-[520px]"
                  >
                    Connect for placements and internships
                  </HeadingTag>
                  <p className="body-3 max-w-[520px] text-[var(--text-secondary)]">
                    Based in {portfolio.meta.location}. Open to campus placement roles and internships in cybersecurity, Python development, and cloud engineering.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton>
                    <a
                      href={`mailto:${portfolio.contact.email}`}
                      className="spatial-cta btn-press button-md inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2"
                    >
                      <EnvelopeSimple className="h-4 w-4" weight="regular" aria-hidden="true" />
                      <span>Email directly</span>
                    </a>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-press caption-4 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2 font-mono text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--highlight-green)]" weight="regular" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                        <span>{portfolio.contact.email}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={portfolio.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="surface-elevated btn-press flex items-center justify-between gap-3 rounded-xl px-4 py-3 hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LinkedinLogo className="h-5 w-5 text-[#2563eb] shrink-0" weight="regular" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="title-4 text-[var(--text-primary)]">LinkedIn</p>
                        <p className="caption-5 truncate font-mono text-[var(--text-muted)]">
                          {portfolio.contact.linkedinLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowSquareOut className="h-4 w-4 text-[var(--text-muted)] shrink-0" weight="regular" aria-hidden="true" />
                  </a>

                  <a
                    href={portfolio.contact.github}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="surface-elevated btn-press flex items-center justify-between gap-3 rounded-xl px-4 py-3 hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <GithubLogo className="h-5 w-5 text-[#7c3aed] shrink-0" weight="regular" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="title-4 text-[var(--text-primary)]">GitHub</p>
                        <p className="caption-5 truncate font-mono text-[var(--text-muted)]">
                          {portfolio.contact.githubLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowSquareOut className="h-4 w-4 text-[var(--text-muted)] shrink-0" weight="regular" aria-hidden="true" />
                  </a>

                  <a
                    href={portfolio.contact.companySite}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="surface-elevated btn-press flex items-center justify-between gap-3 rounded-xl px-4 py-3 hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Globe className="h-5 w-5 text-[#059669] shrink-0" weight="regular" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="title-4 text-[var(--text-primary)]">
                          Nexavanta Tech Solutions
                        </p>
                        <p className="caption-5 truncate font-mono text-[var(--text-muted)]">
                          {portfolio.contact.companySiteLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowSquareOut className="h-4 w-4 text-[var(--text-muted)] shrink-0" weight="regular" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right: Recruiter message form (nested radius: 24px - 16px = 8px inner inputs) */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="min-w-0 lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-6 space-y-4"
                aria-label="Send a message"
              >
                <div>
                  <h3 className="title-2 text-[var(--text-primary)]">
                    Send a message
                  </h3>
                  <p className="caption-2 mt-1 text-[var(--text-muted)]">
                    {portfolio.contact.formEndpoint
                      ? 'Messages deliver directly to my inbox.'
                      : 'Opens a prepared draft in your email application.'}
                  </p>
                </div>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-name" className="title-5 block text-[var(--text-secondary)]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="title-5 block text-[var(--text-secondary)]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="title-5 block text-[var(--text-secondary)]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    maxLength={2000}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, internship timelines, or interview availability."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="spatial-cta btn-press button-md inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 disabled:opacity-60 cursor-pointer"
                >
                  <PaperPlaneRight className="h-4 w-4" weight="regular" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending message' : 'Send message'}</span>
                </button>

                {status === 'sent' && (
                  <p role="status" className="caption-4 text-[var(--highlight-green)]">
                    Message sent to Nagarajan M.
                  </p>
                )}
                {status === 'mailto' && (
                  <p role="status" className="caption-4 text-[var(--accent-strong)]">
                    Prepared email draft opened in your mail application.
                  </p>
                )}
                {status === 'error' && errorMsg && (
                  <p role="alert" className="caption-4 text-rose-500">
                    {errorMsg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;
