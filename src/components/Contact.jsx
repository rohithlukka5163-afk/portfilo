import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Loader2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { profile, contact } = portfolioData;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a clear subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Rohith,\n\n${form.message}\n\nBest regards,\n${form.name}${
        form.email ? ` (${form.email})` : ''
      }`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'submitting', message: 'Sending your message...' });

    try {
      const response = await fetch(contact.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          subject: form.subject.trim(),
          message: form.message.trim(),
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        (data?.success === 'true' || data?.success === true || response.status === 200);

      if (!isSuccess) {
        const apiMessage =
          data?.message ||
          `Submission could not be completed (HTTP ${response.status}).`;
        setStatus({
          type: 'error',
          message: apiMessage,
        });
        return;
      }

      setStatus({
        type: 'success',
        message:
          data?.message ||
          'Your message has been delivered via FormSubmit. Thank you for reaching out!',
      });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.message ||
          'Network error while contacting the submission service. Please try again or use your email app below.',
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            <Mail className="h-3.5 w-3.5" />
            Get In Touch
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s Build Something <span className="text-gradient">Together</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Looking for an enthusiastic IT intern or full-stack collaborator? Send a direct message below and I&apos;ll get back to you promptly.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Open to software engineering internships, freelance web builds, and collaborative student projects.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-400">Email</p>
                        <a
                          href={profile.socials.email.url}
                          className="text-sm font-medium text-white hover:text-cyan-300"
                        >
                          {profile.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                    >
                      {copied ? 'Copied!' : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Location</p>
                      <p className="text-sm font-medium text-white">{profile.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Social Profiles
              </p>
              <div className="mt-3 flex gap-3">
                <a
                  href={profile.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:bg-white/[0.06] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:bg-white/[0.06] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship opportunity, project inquiry, etc."
                aria-invalid={Boolean(errors.subject)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:bg-white/[0.06] focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400/60 focus:bg-white/[0.06] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {/* Honest Submission Status Feedback */}
            {status.type === 'success' && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{status.message}</span>
              </div>
            )}

            {status.type === 'error' && (
              <div
                role="alert"
                className="mt-5 space-y-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-200"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{status.message}</span>
                </div>
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-500/20 px-3 py-1.5 font-semibold text-white transition hover:bg-rose-500/30"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email Client Instead</span>
                </a>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] text-slate-500">
                Delivered securely via {contact.providerName} to {profile.email}
              </p>

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.01] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {status.type === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
