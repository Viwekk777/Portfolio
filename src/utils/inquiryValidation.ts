export interface InquiryFormData {
  name: string;
  email: string;
  companyOrUrl: string;
  service: string;
  brief: string;
}

export type InquiryField = keyof InquiryFormData;

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<InquiryField, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(data: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<InquiryField, string>> = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.service.trim()) {
    errors.service = 'Please select the service you are looking for.';
  }

  if (!data.brief.trim() || data.brief.trim().length < 12) {
    errors.brief = 'Please share a brief overview of your project (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(data: InquiryFormData, recipientEmail: string): string {
  const subject = encodeURIComponent(
    `Project Inquiry: ${data.service || 'Website Project'} — ${data.name.trim()}`
  );
  const lines = [
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    data.companyOrUrl.trim() ? `Business / Current Site: ${data.companyOrUrl.trim()}` : null,
    `Service Needed: ${data.service}`,
    '',
    'Project Overview:',
    data.brief.trim(),
  ].filter((line): line is string => line !== null);

  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
