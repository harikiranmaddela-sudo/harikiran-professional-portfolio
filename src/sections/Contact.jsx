import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  User,
} from 'lucide-react';
import { profile, socials } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ToolIcon } from '../components/BrandIcons';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '';

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please write a message of at least 15 characters.';
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [socialNotice, setSocialNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const trimmedMessage = form.message.trim();
    const startsWithGreeting = /^(hi|hello|hey|dear)\b/i.test(trimmedMessage);
    const bodyText = startsWithGreeting
      ? `${trimmedMessage}\n\nRegards,\n${form.fullName.trim()}\n${form.email.trim()}`
      : `Hi Harikiran,\n\n${trimmedMessage}\n\nRegards,\n${form.fullName.trim()}\n${form.email.trim()}`;
    return `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});

    // Transparent handling when no backend/email service is connected
    if (!CONTACT_ENDPOINT) {
      setStatus({
        type: 'unconfigured',
        message:
          'No email backend is connected yet, so this form did not send an email automatically. Configure VITE_CONTACT_ENDPOINT (e.g., Formspree) in your .env file, or use the "Open in Email Client" button below to email Harikiran directly.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        message: 'Your message has been delivered successfully. Thank you for reaching out!',
      });
      setForm(initialForm);
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send your message through the configured endpoint right now. Please try emailing directly instead.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePlaceholderSocial = (platform) => {
    setSocialNotice(
      `${platform} URL is currently a placeholder. Add your real profile link to socials.${platform.toLowerCase()} in src/data/portfolioData.js.`
    );
  };

  return (
    <section id="contact" className="section-spacing relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet-600/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-cyan-500/12 blur-[120px]"
      />

      <div className="section-container relative z-10">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something"
          highlight="Worth Sharing."
          description="Available to discuss social media management, content creation, community building and creative collaborations."
          align="center"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Direct Contact Information
              </div>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <User className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Full Name</p>
                    <p className="font-heading text-base font-semibold text-white">
                      {profile.fullName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <a
                        href={profile.emailHref}
                        className="break-all font-medium text-white transition-colors hover:text-violet-300"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <a
                      href={profile.phoneHref}
                      className="font-medium text-white transition-colors hover:text-cyan-300"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="font-medium text-white">{profile.location}</p>
                  </div>
                </div>
              </div>

              {/* Primary Direct CTAs */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a href={profile.emailHref} className="btn-primary !px-5 !py-3">
                  <Mail className="h-4 w-4" />
                  Email Me
                </a>
                <a href={profile.phoneHref} className="btn-secondary !px-5 !py-3">
                  <Phone className="h-4 w-4 text-cyan-300" />
                  Call Me
                </a>
              </div>
            </div>

            {/* Social Profile Placeholders */}
            <div className="glass-card rounded-3xl p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Social Profiles
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {socials.linkedin ? (
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-blue-400/40"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-4 w-4 text-blue-400" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderSocial('LinkedIn')}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-dashed border-white/18 bg-white/[0.025] px-4 py-3 text-left text-sm font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                  >
                    <span className="flex flex-col">
                      <span>LinkedIn</span>
                      <span className="text-[10px] font-normal text-slate-500">
                        Profile placeholder
                      </span>
                    </span>
                    <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                      in
                    </span>
                  </button>
                )}

                {socials.instagram ? (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-pink-400/40"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ToolIcon name="instagram" color="#E4405F" className="h-4 w-4" />
                      Instagram
                    </span>
                    <ExternalLink className="h-4 w-4 text-pink-400" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderSocial('Instagram')}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-dashed border-white/18 bg-white/[0.025] px-4 py-3 text-left text-sm font-medium text-slate-300 transition-colors hover:border-pink-400/40 hover:text-white"
                  >
                    <span className="flex flex-col">
                      <span>Instagram</span>
                      <span className="text-[10px] font-normal text-slate-500">
                        Profile placeholder
                      </span>
                    </span>
                    <ToolIcon name="instagram" color="#E4405F" className="h-4 w-4" />
                  </button>
                )}
              </div>

              {socialNotice && (
                <p className="mt-3 rounded-xl border border-amber-400/25 bg-amber-500/[0.07] px-3 py-2 text-xs leading-relaxed text-amber-200/90">
                  {socialNotice}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-bold text-white">Send a Message</h3>
              {!CONTACT_ENDPOINT && (
                <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
                  Email backend not connected
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Fill out the form below. Validation runs in real time, and messages are only marked
              sent when a real email endpoint is configured.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:bg-white/[0.06] focus:outline-none ${
                      errors.fullName
                        ? 'border-rose-400/60 focus:border-rose-400'
                        : 'border-white/12 focus:border-violet-400'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:bg-white/[0.06] focus:outline-none ${
                      errors.email
                        ? 'border-rose-400/60 focus:border-rose-400'
                        : 'border-white/12 focus:border-violet-400'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Collaboration, opportunity or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:bg-white/[0.06] focus:outline-none ${
                    errors.subject
                      ? 'border-rose-400/60 focus:border-rose-400'
                      : 'border-white/12 focus:border-violet-400'
                  }`}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-rose-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share a few details about the role, project or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`w-full resize-y rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:bg-white/[0.06] focus:outline-none ${
                    errors.message
                      ? 'border-rose-400/60 focus:border-rose-400'
                      : 'border-white/12 focus:border-violet-400'
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`rounded-2xl border p-4 text-sm leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                      : status.type === 'unconfigured'
                      ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                      : 'border-rose-400/35 bg-rose-500/10 text-rose-100'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    ) : (
                      <AlertCircle
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          status.type === 'unconfigured' ? 'text-amber-300' : 'text-rose-300'
                        }`}
                      />
                    )}
                    <div>
                      <p>{status.message}</p>
                      {status.type === 'unconfigured' && (
                        <a
                          href={buildMailtoHref()}
                          className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open in Email Client
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-500">
                  Required setup for live submissions:{' '}
                  <code className="rounded bg-white/[0.05] px-1.5 py-0.5 text-slate-300">
                    VITE_CONTACT_ENDPOINT
                  </code>
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
