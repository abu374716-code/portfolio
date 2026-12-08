import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function encodeFormData(data: Record<string, string>): string {
  return Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`
    )
    .join('&');
}

export function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(initialForm);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const emailAddress = portfolioConfig.contact.email.trim();
  const whatsappRaw = portfolioConfig.contact.whatsappNumber.trim();
  const whatsappDigits = whatsappRaw.replace(/\D/g, '');
  const hasWhatsapp = whatsappDigits.length >= 7;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed: FormState = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email);
    if (
      !trimmed.name ||
      !emailValid ||
      !trimmed.subject ||
      !trimmed.message
    ) {
      setErrorMsg(t.contact.errorText);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const formspree = portfolioConfig.contact.formspreeEndpoint.trim();
      if (formspree) {
        await fetch(formspree, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(trimmed),
        });
      } else {
        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeFormData({
            'form-name': 'contact',
            name: trimmed.name,
            email: trimmed.email,
            subject: trimmed.subject,
            message: trimmed.message,
          }),
        });
      }
    } catch {
      // Even if offline or static dev preview rejects POST, keep submitted message ready for copy
    } finally {
      setIsSubmitting(false);
      setSubmittedData(trimmed);
      setForm(initialForm);
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedData) return;
    const text = `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nSubject: ${submittedData.subject}\n\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleWhatsappClick = () => {
    if (hasWhatsapp) {
      window.open(
        `https://wa.me/${whatsappDigits}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      setWhatsappNotice((prev) => !prev);
    }
  };

  return (
    <div>
      <PageHeader
        sectionLabel={t.nav.contact}
        title={t.contact.pageTitle}
        subtitle={t.contact.pageSubtitle}
      />

      <section className="bg-[#08101D]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-800/90 bg-[#0D1729] p-6 sm:p-8">
                <h2 className="text-2xl font-semibold text-white">
                  {t.contact.formHeading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {t.contact.ctaText}
                </p>

                {submittedData ? (
                  <div className="mt-6 rounded-xl border border-[#D4AF37]/40 bg-[#08101D] p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {t.contact.successTitle}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          {t.contact.successBody}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-400">
                          {t.contact.successNetlifyNote}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1729] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#D4AF37]/60 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-[#D4AF37]" />
                            <span>{t.contact.copiedMessage}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>{t.contact.copyMessage}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="inline-flex min-h-[40px] items-center rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#08101D] transition-colors hover:bg-[#E5C158] cursor-pointer"
                      >
                        {t.contact.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <input type="hidden" name="form-name" value="contact" />
                    <p className="hidden">
                      <label>
                        Don’t fill this out if you’re human:{' '}
                        <input name="bot-field" />
                      </label>
                    </p>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-slate-200"
                        >
                          {t.contact.fields.name}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder={t.contact.fields.namePlaceholder}
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-700/80 bg-[#08101D] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-slate-200"
                        >
                          {t.contact.fields.email}
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder={t.contact.fields.emailPlaceholder}
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-700/80 bg-[#08101D] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-slate-200"
                      >
                        {t.contact.fields.subject}
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        placeholder={t.contact.fields.subjectPlaceholder}
                        className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-700/80 bg-[#08101D] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-200"
                      >
                        {t.contact.fields.message}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder={t.contact.fields.messagePlaceholder}
                        className="mt-2 block w-full rounded-lg border border-slate-700/80 bg-[#08101D] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-200"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#08101D] transition-colors hover:bg-[#E5C158] disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {isSubmitting
                          ? t.contact.submittingButton
                          : t.contact.submitButton}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Direct Channels & Placeholders */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0D1729] p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-wider text-[#D4AF37]">
                  {t.contact.ctaHeading}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-white">
                  {t.contact.directHeading}
                </h2>

                <div className="mt-6 space-y-5">
                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#08101D] text-[#D4AF37]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        {t.contact.emailLabel}
                      </p>
                      {emailAddress ? (
                        <a
                          href={`mailto:${emailAddress}`}
                          className="mt-1 block break-all text-sm font-medium text-white transition-colors hover:text-[#E5C158]"
                        >
                          {emailAddress}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm text-slate-300">
                          {t.contact.emailPlaceholderText}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#08101D] text-[#D4AF37]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        {t.contact.locationLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {t.meta.location}
                      </p>
                    </div>
                  </div>

                  {/* WhatsApp Button */}
                  <div className="border-t border-slate-800/80 pt-5">
                    <p className="text-xs font-medium text-slate-400">
                      {t.contact.whatsappLabel}
                    </p>
                    <button
                      type="button"
                      onClick={handleWhatsappClick}
                      className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-5 py-2.5 text-sm font-semibold text-[#E5C158] transition-colors hover:bg-[#D4AF37]/20 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>
                        {hasWhatsapp
                          ? `${t.contact.whatsappButton} (${whatsappRaw})`
                          : t.contact.whatsappButton}
                      </span>
                    </button>

                    {(whatsappNotice || !hasWhatsapp) && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                        {t.contact.whatsappPlaceholderNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Social Media Placeholders */}
              <div className="rounded-xl border border-slate-800/90 bg-[#0D1729] p-6 sm:p-7">
                <h3 className="text-base font-semibold text-white">
                  {t.contact.socialHeading}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {t.contact.socialPlaceholderNote}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {t.contact.socialPlatforms.map((platform) => {
                    const url = portfolioConfig.contact.socialLinks[platform.key].trim();
                    const isConfigured =
                      url.startsWith('http://') || url.startsWith('https://');

                    if (isConfigured) {
                      return (
                        <a
                          key={platform.key}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center justify-between rounded-lg border border-slate-700 bg-[#08101D] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158]"
                        >
                          <span>{platform.label}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      );
                    }

                    return (
                      <div
                        key={platform.key}
                        className="flex min-h-[42px] items-center justify-between rounded-lg border border-dashed border-slate-700/80 bg-[#08101D]/60 px-3.5 py-2 text-xs text-slate-400"
                      >
                        <span className="font-medium text-slate-300">
                          {platform.label}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          [URL]
                        </span>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-5 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-500">
                  {t.contact.placeholderConfigNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
