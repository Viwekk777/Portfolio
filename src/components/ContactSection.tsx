import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import {
  buildMailtoHref,
  InquiryField,
  InquiryFormData,
  validateInquiry,
} from '../utils/inquiryValidation';

const CONTACT_SERVICE_OPTIONS = [
  'Basic HTML, CSS, JS or PHP Website / Script',
  'Business, Portfolio or Local Website (WordPress or Hand-Coded)',
  'E-Commerce Store or Catalog (WooCommerce)',
  'LMS or Course Website (Tutor LMS)',
  'Custom PHP & MySQL Web App (Booking, Dashboard, Data Tool)',
  'Basic SEO, Speed, Security or Quick Fix',
  'Not Sure — Need Advice',
];

function getContactService(service: string) {
  const normalized = service.toLowerCase();
  if (normalized.includes('e-commerce') || normalized.includes('woocommerce')) {
    return CONTACT_SERVICE_OPTIONS[2];
  }
  if (normalized.includes('lms') || normalized.includes('course')) {
    return CONTACT_SERVICE_OPTIONS[3];
  }
  if (normalized.includes('seo') || normalized.includes('speed') || normalized.includes('fix')) {
    return CONTACT_SERVICE_OPTIONS[5];
  }
  if (normalized.includes('php') || normalized.includes('mysql') || normalized.includes('development')) {
    return CONTACT_SERVICE_OPTIONS[4];
  }
  return CONTACT_SERVICE_OPTIONS[1];
}

interface ContactSectionProps {
  selectedService: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    companyOrUrl: '',
    service: CONTACT_SERVICE_OPTIONS[1],
    brief: '',
  });
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [emailCopyError, setEmailCopyError] = useState('');
  const [briefCopyError, setBriefCopyError] = useState('');

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: getContactService(selectedService) }));
    }
  }, [selectedService]);

  const handleFieldChange = (field: InquiryField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiry(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    window.location.href = mailtoHref;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_IDENTITY.email);
      setCopiedEmail(true);
      setEmailCopyError('');
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setEmailCopyError('Clipboard access is unavailable. Select and copy the email address.');
    }
  };

  const handleCopyBrief = async () => {
    const summaryText = [
      `To: ${PORTFOLIO_IDENTITY.email}`,
      `From: ${formData.name} (${formData.email})`,
      formData.companyOrUrl ? `Website/Business: ${formData.companyOrUrl}` : null,
      `Service: ${formData.service}`,
      '',
      formData.brief,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedBrief(true);
      setBriefCopyError('');
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setBriefCopyError('Clipboard access is unavailable. Copy your details from the form fields above.');
    }
  };

  const mailtoHref = buildMailtoHref(formData, PORTFOLIO_IDENTITY.email);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 border-t border-white/10 bg-[#070709]/95 backdrop-blur-sm px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left column: Direct contact & conversion reassurance */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-wider text-white/55">Contact</p>
              <h2
                id="contact-heading"
                className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.18] tracking-[-0.01em] text-white text-balance"
              >
                Ready to build or improve your website? Let&apos;s discuss your project.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                Share what you need—whether it&apos;s a small HTML, CSS, JavaScript, or PHP job, a WordPress site, a WooCommerce store, or a custom PHP/MySQL application.
              </p>

              <div className="mt-9 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm text-white underline decoration-white/35 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{PORTFOLIO_IDENTITY.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs text-white transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span aria-live="polite">{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                    {copiedEmail ? (
                      <Check
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="h-3.5 w-3.5 text-white/70"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
                {emailCopyError && <p className="text-xs text-amber-200" role="status">{emailCopyError}</p>}
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60">
              <p>
                Website:{' '}
                <a
                  href={`https://${PORTFOLIO_IDENTITY.brand}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 underline underline-offset-4 decoration-white/30 hover:decoration-white"
                >
                  {PORTFOLIO_IDENTITY.brand}
                </a>
              </p>
              <p className="mt-2">
                Helpful details to share: your current site (if any), main goals, required features, and rough timeline.
              </p>
            </div>
          </div>

          {/* Right column: Validated Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-white/[0.02] p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-white/75"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="e.g. Aarav Shrestha"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-medium text-white/75"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block text-xs font-medium text-white/75"
                    >
                      Service Needed
                    </label>
                    <select
                      id="inquiry-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white focus:border-white"
                    >
                      {CONTACT_SERVICE_OPTIONS.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-xs font-medium text-white/75"
                    >
                      Business or Existing Website (Optional)
                    </label>
                    <input
                      id="inquiry-company"
                      name="companyOrUrl"
                      type="text"
                      value={formData.companyOrUrl}
                      onChange={(e) =>
                        handleFieldChange('companyOrUrl', e.target.value)
                      }
                      placeholder="yourbusiness.com"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="block text-xs font-medium text-white/75"
                  >
                    Project Overview
                  </label>
                  <textarea
                    id="inquiry-brief"
                    name="brief"
                    rows={4}
                    required
                    value={formData.brief}
                    onChange={(e) => handleFieldChange('brief', e.target.value)}
                    aria-invalid={Boolean(errors.brief)}
                    placeholder="Tell me what you want to build, redesign, or improve..."
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white"
                  />
                  {errors.brief && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.brief}
                    </p>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-white/55">
                  This opens your email app with the brief filled in; it does
                  not send the message automatically.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-10 items-center gap-2 text-xs text-white/70 underline decoration-white/25 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span>{copiedBrief ? 'Brief copied!' : 'Copy Brief'}</span>
                    {copiedBrief && (
                      <Check
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>Open Email Draft</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {briefCopyError && (
                  <p className="text-xs text-amber-200" role="status">
                    {briefCopyError}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
