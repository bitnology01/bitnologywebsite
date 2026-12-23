import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { api } from '@/lib/api';
import { getVisitorKey } from '@/lib/visitorTracker';

const CONTACT_EMAIL = 'bitnology01@gmail.com';
const WHATSAPP_CONTACTS = [
  {
    name: 'Yagnesh Kotwal',
    display: '+91 77568 87134',
    wa: '917756887134',
  },
  {
    name: 'Prem Soma',
    display: '+91 72495 63300',
    wa: '917249563300',
  },
];

const HELP_OPTIONS = [
  'Automate manual work',
  'Build a custom web or mobile app',
  'AI & smart document/vision system',
  'Institutional or business portal',
  'Something else / Not sure yet',
];

export function ContactSection() {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(HELP_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    setSubmitting(true);
    try {
      await api.submitContact({
        name: fullName.trim(),
        email: email.trim(),
        service: topic,
        budget_range: 'Not specified',
        message: company.trim()
          ? `Company: ${company.trim()}\n\n${message.trim()}`
          : message.trim(),
        visitor_key: getVisitorKey(),
      });
      setSubmitted(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send message right now.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setCompany('');
    setTopic(HELP_OPTIONS[0]);
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  const reveal = (delay = 0) => ({
    initial: reducedMotion ? undefined : { opacity: 0, y: 24 },
    whileInView: reducedMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 } as const,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-24 border-t border-slate-200/80 dark:border-[var(--border-subtle)] bg-[#F8FAFC] dark:bg-[var(--bg-0)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <motion.div {...reveal(0)} className="lg:col-span-5">
            <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
              Get In Touch
            </p>

            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              <span className="block text-slate-900 dark:text-white">
                Tell us what you
              </span>
              <span className="block text-blue-600 dark:text-blue-400">
                want to build or solve.
              </span>
            </h2>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mt-4">
              Share the problem you&apos;re facing, the manual task slowing you
              down, or the product you want to launch. We&apos;ll review it and
              reply within 24 hours with a clear plan.
            </p>

            {/* Bottom Direct Contact Card */}
            <div className="mt-8 space-y-3 max-w-md">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full text-left bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-4 flex items-center justify-between hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400">
                    <Mail size={20} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Email us directly
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {CONTACT_EMAIL}
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <Check size={14} /> Copied ✓
                    </span>
                  ) : (
                    <ArrowUpRight size={18} />
                  )}
                </span>
              </button>

              {WHATSAPP_CONTACTS.map((person) => (
                <a
                  key={person.wa}
                  href={`https://wa.me/${person.wa}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-4 flex items-center justify-between hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <MessageCircle size={20} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        WhatsApp • {person.name}
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {person.display}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-slate-500 dark:text-slate-400 shrink-0"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Minimal 5-Field Form Card */}
          <motion.div {...reveal(0.15)} className="lg:col-span-7">
            <div className="bg-white dark:bg-[var(--bg-1)] rounded-3xl border border-slate-200/80 dark:border-[var(--border-subtle)] shadow-xl p-6 md:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-14 text-center space-y-4"
                  >
                    <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={30} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                      Message sent! We&apos;ll get back to you within 24 hours.
                    </h3>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer pt-2"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                  >
                    {/* Row 1: Full name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full name *"
                        aria-label="Full name"
                        className="w-full bg-slate-100/80 dark:bg-[var(--bg-0)] focus:bg-white dark:focus:bg-[var(--bg-0)] border border-transparent focus:border-blue-600 rounded-xl px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 transition-all outline-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email address *"
                        aria-label="Email address"
                        className="w-full bg-slate-100/80 dark:bg-[var(--bg-0)] focus:bg-white dark:focus:bg-[var(--bg-0)] border border-transparent focus:border-blue-600 rounded-xl px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 transition-all outline-none"
                      />
                    </div>

                    {/* Row 2: Company + What can we help you with? */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company / Organization (optional)"
                        aria-label="Company or Organization"
                        className="w-full bg-slate-100/80 dark:bg-[var(--bg-0)] focus:bg-white dark:focus:bg-[var(--bg-0)] border border-transparent focus:border-blue-600 rounded-xl px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 transition-all outline-none"
                      />
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        aria-label="What can we help you with?"
                        className="w-full bg-slate-100/80 dark:bg-[var(--bg-0)] focus:bg-white dark:focus:bg-[var(--bg-0)] border border-transparent focus:border-blue-600 rounded-xl px-4 py-3.5 text-sm text-slate-900 dark:text-white transition-all outline-none cursor-pointer"
                      >
                        {HELP_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Row 3: Message */}
                    <div className="mt-4">
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us briefly about your problem or project idea... *"
                        aria-label="Project details"
                        className="w-full bg-slate-100/80 dark:bg-[var(--bg-0)] focus:bg-white dark:focus:bg-[var(--bg-0)] border border-transparent focus:border-blue-600 rounded-xl px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 transition-all outline-none resize-none"
                      />
                    </div>

                    {error && (
                      <p className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {error}
                      </p>
                    )}

                    {/* Full-Width Primary Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-4 rounded-full shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {submitting ? 'Sending...' : 'Send message'}
                      <ArrowRight size={18} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
