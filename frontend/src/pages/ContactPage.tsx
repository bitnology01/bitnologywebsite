import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { getVisitorKey } from '@/lib/visitorTracker';
import { useToast } from '@/components/ui/Toast';

const SERVICE_OPTIONS = [
  'Web and Mobile Development',
  'Custom Software and ERP',
  'AI and Data Solutions',
  'Cloud and DevOps',
  'UI/UX Design',
  'Maintenance and Support',
];

const BUDGET_OPTIONS = [
  'Under $5k',
  '$5k - $15k',
  '$15k - $35k',
  '$35k+',
  'Flexible',
];

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  service: z.string().min(2, 'Please select a service'),
  budget_range: z.string().min(2, 'Please select a budget range'),
  message: z
    .string()
    .min(2, 'Please share at least 2 characters about your project')
    .max(2000, 'Message must be under 2000 characters'),
  website_hp: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: 'Web and Mobile Development',
      budget_range: '$5k - $15k',
      website_hp: '',
      message: '',
    },
  });

  const selectedService = watch('service');
  const selectedBudget = watch('budget_range');
  const messageValue = watch('message') || '';

  const copyText = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast(`${label} copied to clipboard`, 'success');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast('Could not copy to clipboard', 'error');
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    try {
      await api.submitContact({ ...values, visitor_key: getVisitorKey() });
      setSubmitted(true);
      reset({
        service: 'Web and Mobile Development',
        budget_range: '$5k - $15k',
        website_hp: '',
        message: '',
      });
      toast('Inquiry received! We will reply within 1 business day.', 'success');
    } catch {
      toast('Could not reach the backend API. Please verify FastAPI is running.', 'error');
    }
  };

  return (
    <main className="bg-[var(--bg-0)]">
      {/* Subtle Dot-Grid Header Band */}
      <section className="relative border-b border-[var(--border-subtle)] py-16 sm:py-20 overflow-hidden">
        <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">Contact Bitnology Solutions</Badge>
              <Badge variant="success">
                <Clock size={12} /> Replies within 1 business day
              </Badge>
            </div>
            <h1 className="text-hero text-[var(--text-0)]">
              Tell us what you’re building.
            </h1>
            <p className="text-subhead text-[var(--text-1)]">
              Share your goals, timeline, and budget range. You’ll hear back
              directly from an engineer—not a sales script.
            </p>
          </div>
        </div>
      </section>

      {/* Main 12-Column Contact Workspace */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Channels + What Happens Next */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6 space-y-4">
                <h2 className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
                  Direct Channels
                </h2>

                {/* Email with Copy */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail size={18} className="text-[#4d6bff] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono-label text-[var(--text-2)]">
                        EMAIL
                      </div>
                      <div className="text-sm font-medium text-[var(--text-0)] truncate">
                        [CONTACT_EMAIL_ADDRESS]
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('Email', '[CONTACT_EMAIL_ADDRESS]')}
                    className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-1)] text-[var(--text-1)] hover:text-[var(--text-0)] cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'Email' ? (
                      <Check size={15} className="text-[var(--success)]" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>

                {/* Phone with Copy */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone size={18} className="text-[#4d6bff] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono-label text-[var(--text-2)]">
                        PHONE / WHATSAPP
                      </div>
                      <div className="text-sm font-medium text-[var(--text-0)] truncate">
                        [CONTACT_PHONE_NUMBER]
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('Phone', '[CONTACT_PHONE_NUMBER]')}
                    className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-1)] text-[var(--text-1)] hover:text-[var(--text-0)] cursor-pointer"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'Phone' ? (
                      <Check size={15} className="text-[var(--success)]" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>

                {/* Location Card */}
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-4">
                  <MapPin size={18} className="text-[#4d6bff] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-mono-label text-[var(--text-2)]">
                      STUDIO LOCATION
                    </div>
                    <div className="text-sm font-medium text-[var(--text-0)]">
                      [COMPANY_OFFICE_ADDRESS], Maharashtra, India
                    </div>
                    <div className="text-xs text-[var(--text-2)] mt-1">
                      IST (UTC+5:30) • Working globally with remote &amp; local teams
                    </div>
                  </div>
                </div>

                {/* WIT Link */}
                <div className="pt-1">
                  <a
                    href="https://witsolapur.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] px-4 py-3 text-xs font-medium text-[var(--text-0)] hover:border-[#001EFF]/50 transition-colors"
                  >
                    <span>WIT Solapur Work</span>
                    <ExternalLink size={13} className="text-[var(--text-2)]" />
                  </a>
                </div>
              </div>

              {/* What happens next */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6 space-y-4">
                <h2 className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
                  What Happens Next
                </h2>
                <ol className="space-y-3 text-sm">
                  {[
                    {
                      num: '01',
                      title: 'Brief Review',
                      desc: 'We review your requirements and prepare relevant technical questions.',
                    },
                    {
                      num: '02',
                      title: '20-Minute Discovery Call',
                      desc: 'A focused conversation on architecture, milestones, and priorities.',
                    },
                    {
                      num: '03',
                      title: 'Clear Scope & Proposal',
                      desc: 'You receive a transparent timeline, deliverables list, and estimate.',
                    },
                  ].map((step) => (
                    <li key={step.num} className="flex items-start gap-3">
                      <span className="font-mono-label text-xs font-bold text-[#4d6bff] bg-[var(--accent-soft)] px-2 py-1 rounded-md shrink-0">
                        {step.num}
                      </span>
                      <div>
                        <div className="font-semibold text-[var(--text-0)]">
                          {step.title}
                        </div>
                        <div className="text-xs text-[var(--text-2)]">
                          {step.desc}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right Column: Interactive Validated Form */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6 sm:p-10 shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--success-soft)] text-[var(--success)] mx-auto">
                    <CheckCircle2 size={34} />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-[var(--text-0)]">
                    Brief received — thank you!
                  </h2>
                  <p className="text-sm text-[var(--text-1)] max-w-md mx-auto leading-relaxed">
                    Your inquiry is saved in our Python backend and visible in
                    the <span className="font-mono-label">/admin</span> leads
                    pipeline. We will respond within one business day.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Send another inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  {/* Honeypot field */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                    {...register('website_hp')}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-label text-[var(--text-1)] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        {...register('name')}
                        placeholder="Aarav Sharma"
                        className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-4 py-2.5 text-sm text-[var(--text-0)]"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono-label text-[var(--text-1)] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        placeholder="aarav@company.com"
                        className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-4 py-2.5 text-sm text-[var(--text-0)]"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-label text-[var(--text-1)] mb-1.5">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      {...register('phone')}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-4 py-2.5 text-sm text-[var(--text-0)]"
                    />
                  </div>

                  {/* Interactive Service Pills */}
                  <div>
                    <label className="block text-xs font-mono-label text-[var(--text-1)] mb-2">
                      What can we help you build? *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((svc) => {
                        const active = selectedService === svc;
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => setValue('service', svc, { shouldValidate: true })}
                            className={`px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all border ${
                              active
                                ? 'bg-[#001EFF] text-white border-[#001EFF] shadow-sm'
                                : 'bg-[var(--bg-0)] text-[var(--text-1)] border-[var(--border-subtle)] hover:border-[#001EFF]/50'
                            }`}
                          >
                            {svc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Budget Pills */}
                  <div>
                    <label className="block text-xs font-mono-label text-[var(--text-1)] mb-2">
                      Estimated Budget Range *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map((budget) => {
                        const active = selectedBudget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            onClick={() =>
                              setValue('budget_range', budget, { shouldValidate: true })
                            }
                            className={`px-3.5 py-2 rounded-xl text-xs font-mono-label cursor-pointer transition-all border ${
                              active
                                ? 'bg-[#001EFF] text-white border-[#001EFF] shadow-sm'
                                : 'bg-[var(--bg-0)] text-[var(--text-1)] border-[var(--border-subtle)] hover:border-[#001EFF]/50'
                            }`}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message with live character count */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-mono-label text-[var(--text-1)]">
                        Project Details *
                      </label>
                      <span className="text-[11px] font-mono-label text-[var(--text-2)]">
                        {messageValue.length} / 2000
                      </span>
                    </div>
                    <textarea
                      rows={5}
                      {...register('message')}
                      placeholder="Tell us about your goals, key features, and target launch window..."
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-4 py-3 text-sm text-[var(--text-0)]"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-2)]">
                      <ShieldCheck size={15} className="text-[var(--success)]" />
                      Protected by spam &amp; rate-limit checks
                    </span>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      <Send size={16} />
                      {isSubmitting ? 'Sending...' : 'Send inquiry'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
