import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';

type FormStatus = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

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

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    const endpoint = portfolio.contact.formEndpoint.trim();

    if (!endpoint) {
      const subject = encodeURIComponent(`Placement Inquiry from ${cleanName}`);
      const body = encodeURIComponent(
        `${cleanMessage}\n\n— ${cleanName}\nReply to: ${cleanEmail}`
      );
      window.location.href = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`;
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
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMsg('Could not send right now. Please email me directly or copy my address.');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/40';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left: Direct channels */}
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                    Contact
                  </p>
                  <h1
                    id="contact-heading"
                    className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
                  >
                    Let&apos;s connect for placements &amp; internships.
                  </h1>
                  <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    Based in {portfolio.meta.location}. Happy to discuss campus placement roles, internships in cybersecurity, Python development, or cloud &amp; DevOps.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton>
                    <a
                      href={`mailto:${portfolio.contact.email}`}
                      className="btn-press inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#060E1A] hover:bg-[var(--accent-strong)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email directly</span>
                    </a>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-press inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--highlight-green)]" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>{portfolio.contact.email}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={portfolio.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card btn-press flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 hover:border-[var(--border-accent)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Linkedin className="h-5 w-5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)]">LinkedIn</p>
                        <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                          {portfolio.contact.linkedinLabel}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={portfolio.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card btn-press flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 hover:border-[var(--border-accent)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Github className="h-5 w-5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)]">GitHub</p>
                        <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                          {portfolio.contact.githubLabel}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={portfolio.contact.companySite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card btn-press flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 hover:border-[var(--border-accent)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Globe className="h-5 w-5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          Nexavanta Tech Solutions
                        </p>
                        <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                          {portfolio.contact.companySiteLabel}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right: Quick recruiter message form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4"
                aria-label="Send a message"
              >
                <div>
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    Send a quick message
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {portfolio.contact.formEndpoint
                      ? 'Messages go straight to my inbox.'
                      : 'Opens a pre-filled draft in your email app (add a Formspree/Web3Forms endpoint in src/data/portfolio.ts to submit directly).'}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name / company"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role, internship details, or interview schedule..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#060E1A] hover:bg-[var(--accent-strong)] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending…' : 'Send Message'}</span>
                </button>

                {status === 'sent' && (
                  <p role="status" className="text-xs font-medium text-[var(--highlight-green)]">
                    Message sent — thank you for reaching out!
                  </p>
                )}
                {status === 'mailto' && (
                  <p role="status" className="text-xs text-[var(--accent-strong)]">
                    Opened a pre-filled email draft in your mail app. You can also copy my email address on the left.
                  </p>
                )}
                {status === 'error' && errorMsg && (
                  <p role="alert" className="text-xs font-medium text-rose-500">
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
