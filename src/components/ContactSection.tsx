import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO_IDENTITY, SERVICES_LIST } from '../data/portfolioData';
import {
  buildMailtoHref,
  InquiryField,
  InquiryFormData,
  validateInquiry,
} from '../utils/inquiryValidation';

interface ContactSectionProps {
  selectedService: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    companyOrUrl: '',
    service: selectedService || SERVICES_LIST[0].title,
    brief: '',
  });
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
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
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_IDENTITY.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_IDENTITY.email}`;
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
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Ignore if clipboard unavailable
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
                Share what your business needs—whether it&apos;s a new WordPress website, a WooCommerce store, Elementor updates, custom PHP functionality, or a technical SEO &amp; GEO review.
              </p>

              <div className="mt-9 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Directly</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy ${PORTFOLIO_IDENTITY.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>
                      {copiedEmail ? 'Email copied' : PORTFOLIO_IDENTITY.email}
                    </span>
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
              {!submitted ? (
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
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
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
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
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
                        onChange={(e) =>
                          handleFieldChange('service', e.target.value)
                        }
                        aria-invalid={Boolean(errors.service)}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                      >
                        {SERVICES_LIST.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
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
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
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
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0c0d11] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                    />
                    {errors.brief && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-white/50">
                      Prepares a structured project brief for direct email delivery.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span>Prepare Project Inquiry</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <Check className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-heading text-xl text-white">
                      Your project brief is ready to send
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-white/75">
                    Click below to open your email app with your project details pre-filled for{' '}
                    <span className="text-white">{PORTFOLIO_IDENTITY.email}</span>, or copy the summary directly.
                  </p>

                  <div className="rounded-xl border border-white/10 bg-[#0c0d11] p-4 text-sm text-white/80 space-y-1.5">
                    <p>
                      <span className="text-white/50">Name:</span> {formData.name}
                    </p>
                    <p>
                      <span className="text-white/50">Email:</span> {formData.email}
                    </p>
                    {formData.companyOrUrl && (
                      <p>
                        <span className="text-white/50">Website:</span>{' '}
                        {formData.companyOrUrl}
                      </p>
                    )}
                    <p>
                      <span className="text-white/50">Service:</span>{' '}
                      {formData.service}
                    </p>
                    <p className="pt-1 text-white/70">{formData.brief}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span>{copiedBrief ? 'Brief copied' : 'Copy Brief'}</span>
                      {copiedBrief ? (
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

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs text-white/65 underline underline-offset-4 hover:text-white"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
