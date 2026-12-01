import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, Clock, Mail, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CONTACT_EMAIL,
  LocalizedService,
  LocalizedTeamMember,
  TranslationBundle,
} from '../i18n/translations';
import { BotanicalArcFlourish } from './BotanicalIcons';
import { MinusioVectorMap } from './MinusioVectorMap';
import { OrganicReveal, PREMIUM_EASE } from './MotionPrimitives';

interface AppointmentSectionProps {
  t: TranslationBundle['appointmentSection'];
  mapTranslations: TranslationBundle['vectorMap'];
  services: LocalizedService[];
  teamMembers: LocalizedTeamMember[];
  preselectedServiceId: string;
  preselectedTherapist: string;
}

interface FormErrors {
  fullName?: string;
  contact?: string;
  privacyAccepted?: string;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  t,
  mapTranslations,
  services,
  teamMembers,
  preselectedServiceId,
  preselectedTherapist,
}) => {
  const prefersReduced = useReducedMotion();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(preselectedServiceId || services[0].id);
  const [therapist, setTherapist] = useState(preselectedTherapist || '');
  const [timeWindowIndex, setTimeWindowIndex] = useState(0);
  const [hasPrescription, setHasPrescription] = useState<'yes' | 'no' | 'unsure'>('unsure');
  const [notes, setNotes] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    serviceId: string;
    therapistName: string;
    timeWindowIndex: number;
    mailtoHref: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (preselectedTherapist) {
      setTherapist(preselectedTherapist);
    }
  }, [preselectedTherapist]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = t.errors.fullName;
    }

    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    const phoneValid = phoneDigits.length >= 7;

    if (!trimmedEmail && !trimmedPhone) {
      nextErrors.contact = t.errors.contactMissing;
    } else if (trimmedEmail && !emailValid) {
      nextErrors.contact = t.errors.emailInvalid;
    } else if (trimmedPhone && !phoneValid && !emailValid) {
      nextErrors.contact = t.errors.phoneInvalid;
    }

    if (!privacyAccepted) {
      nextErrors.privacyAccepted = t.errors.privacy;
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setShakeTrigger((prev) => prev + 1);
      return;
    }

    setErrors({});
    const chosenService = services.find((s) => s.id === serviceId)?.name ?? services[0].name;
    const chosenTherapist = therapist || t.firstAvailableOption;
    const chosenWindow = t.timeWindows[timeWindowIndex] ?? t.timeWindows[0];
    const prescriptionText =
      t.prescriptionOptions.find((o) => o.id === hasPrescription)?.label ?? '';

    const subject = encodeURIComponent(`Studio Remorino — ${chosenService} (${fullName.trim()})`);
    const bodyLines = [
      `${t.fullNameLabel}: ${fullName.trim()}`,
      email.trim() ? `${t.emailLabel}: ${email.trim()}` : '',
      phone.trim() ? `${t.phoneLabel}: ${phone.trim()}` : '',
      `${t.therapyLabel}: ${chosenService}`,
      `${t.therapistLabel}: ${chosenTherapist}`,
      `${t.timeWindowLabel}: ${chosenWindow}`,
      `${t.prescriptionLegend} ${prescriptionText}`,
      notes.trim() ? `${t.notesLabel}: ${notes.trim()}` : '',
    ].filter(Boolean);

    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n'),
    )}`;

    setSubmittedSummary({
      name: fullName.trim(),
      serviceId,
      therapistName: chosenTherapist,
      timeWindowIndex,
      mailtoHref,
    });
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setNotes('');
    setPrivacyAccepted(false);
    setErrors({});
  };

  const activeTimeWindowLabel = t.timeWindows[timeWindowIndex] ?? t.timeWindows[0];
  const submittedServiceName =
    services.find((s) => s.id === submittedSummary?.serviceId)?.name ?? services[0].name;
  const submittedWindowLabel =
    t.timeWindows[submittedSummary?.timeWindowIndex ?? 0] ?? t.timeWindows[0];

  return (
    <section id="appointment" className="relative py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
        {/* Centered Header */}
        <OrganicReveal className="mx-auto mb-14 max-w-[540px] text-center">
          <BotanicalArcFlourish className="mx-auto mb-3 h-8 w-24 text-[#c8956c]/45" />
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
            {t.eyebrow}
          </p>
          <h2 className="font-display mb-5 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px]">
            {t.title}
          </h2>
          <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
            {t.description}
          </p>
        </OrganicReveal>

        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7 sm:p-11 shadow-[0_18px_42px_-24px_rgba(50,33,19,0.18)]">
            {submittedSummary ? (
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.38, ease: PREMIUM_EASE }}
                className="py-6 text-center"
              >
                <div className="wellness-ring-frame mx-auto mb-6 flex h-20 w-20 items-center justify-center bg-[#f9f1e8] dark:bg-[#2a1d12]">
                  <svg
                    viewBox="0 0 36 36"
                    className="h-9 w-9 text-[var(--accent-sage)]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M8 18.5L15 25.5L28 11.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.1, ease: PREMIUM_EASE }}
                    />
                  </svg>
                </div>

                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
                  {t.successEyebrow}
                </p>
                <h3 className="font-display mb-3 text-[30px] font-normal text-[#322113] dark:text-[#f9f1e8]">
                  {t.successTitlePrefix}, {submittedSummary.name}
                </h3>
                <p className="mx-auto mb-7 max-w-[46ch] text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                  {t.successBodyPart1}{' '}
                  <strong className="font-semibold text-[#322113] dark:text-[#f9f1e8]">
                    {submittedServiceName}
                  </strong>{' '}
                  ({submittedSummary.therapistName}) {t.successBodyPart2}{' '}
                  <strong className="font-semibold text-[#322113] dark:text-[#f9f1e8]">
                    {submittedWindowLabel}
                  </strong>
                  . {t.successBodyPart3}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={submittedSummary.mailtoHref}
                    className="btn-organic-primary inline-flex items-center gap-2 rounded-[7px] px-5 py-2.5 text-[13px] font-medium"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    <span>{t.openEmailClientCta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-organic-ghost inline-flex items-center rounded-[7px] px-5 py-2.5 text-[13px] font-medium cursor-pointer"
                  >
                    {t.sendAnother}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                key={shakeTrigger}
                onSubmit={handleSubmit}
                noValidate
                className={`space-y-5 ${shakeTrigger > 0 && Object.keys(errors).length > 0 ? 'animate-error-shake' : ''}`}
              >
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-fullname"
                    className="mb-1.5 block text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]"
                  >
                    {t.fullNameLabel} <span className="text-[#c8956c]">*</span>
                  </label>
                  <input
                    id="booking-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder={t.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className="h-[44px] w-full rounded-[8px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/65 dark:bg-[#2a1d12] px-3.5 text-[15px] text-[#322113] dark:text-[#f9f1e8] placeholder:text-[#745844]/65 dark:placeholder:text-[#b79279]/70 transition-colors"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#a94438] dark:text-[#f2a69c]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email & Phone */}
                <div>
                  <label
                    htmlFor="booking-email"
                    className="mb-1.5 block text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]"
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    placeholder={t.emailPlaceholder}
                    aria-invalid={Boolean(errors.contact)}
                    className="h-[44px] w-full rounded-[8px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/65 dark:bg-[#2a1d12] px-3.5 text-[15px] text-[#322113] dark:text-[#f9f1e8] placeholder:text-[#745844]/65 dark:placeholder:text-[#b79279]/70 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1.5 block text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]"
                  >
                    {t.phoneLabel}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    placeholder={t.phonePlaceholder}
                    aria-invalid={Boolean(errors.contact)}
                    className="h-[44px] w-full rounded-[8px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/65 dark:bg-[#2a1d12] px-3.5 text-[15px] text-[#322113] dark:text-[#f9f1e8] placeholder:text-[#745844]/65 dark:placeholder:text-[#b79279]/70 transition-colors"
                  />
                  {errors.contact && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#a94438] dark:text-[#f2a69c]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.contact}</span>
                    </p>
                  )}
                </div>

                {/* Therapy Focus */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-1.5 block text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]"
                  >
                    {t.therapyLabel}
                  </label>
                  <select
                    id="booking-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="h-[44px] w-full rounded-[8px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/65 dark:bg-[#2a1d12] px-3.5 text-[15px] text-[#322113] dark:text-[#f9f1e8] transition-colors"
                  >
                    {services.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} ({item.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Therapist */}
                <div>
                  <label
                    htmlFor="booking-therapist"
                    className="mb-1.5 block text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]"
                  >
                    {t.therapistLabel}
                  </label>
                  <select
                    id="booking-therapist"
                    value={therapist}
                    onChange={(e) => setTherapist(e.target.value)}
                    className="h-[44px] w-full rounded-[8px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/65 dark:bg-[#2a1d12] px-3.5 text-[15px] text-[#322113] dark:text-[#f9f1e8] transition-colors"
                  >
                    <option value="">{t.firstAvailableOption}</option>
                    {teamMembers.map((member) => (
                      <option key={member.id} value={member.name}>
                        {member.name} — {member.role}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Time Window */}
                <div>
                  <label
                    htmlFor="booking-window"
                    className="mb-1.5 block text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]"
                  >
                    {t.timeWindowLabel}
                  </label>
                  <select
                    id="booking-window"
                    value={activeTimeWindowLabel}
                    onChange={(e) => {
                      const idx = t.timeWindows.indexOf(e.target.value);
                      setTimeWindowIndex(idx >= 0 ? idx : 0);
                    }}
                    className="h-[44px] w-full rounded-[8px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/65 dark:bg-[#2a1d12] px-3.5 text-[15px] text-[#322113] dark:text-[#f9f1e8] transition-colors"
                  >
                    {t.timeWindows.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Doctor Prescription Radio Buttons */}
                <fieldset>
                  <legend className="mb-2 text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]">
                    {t.prescriptionLegend}
                  </legend>
                  <div className="grid grid-cols-3 gap-2.5">
                    {t.prescriptionOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setHasPrescription(option.id)}
                        aria-pressed={hasPrescription === option.id}
                        className={`h-[44px] rounded-[8px] border px-2 text-[13px] font-medium transition-colors cursor-pointer ${
                          hasPrescription === option.id
                            ? 'border-[#c8956c] bg-[#fdebd3] dark:bg-[#493524] text-[#322113] dark:text-[#f9f1e8]'
                            : 'border-[#ddc3b0] dark:border-[#5c4331] bg-transparent text-[#745844] dark:text-[#ddc3b0] hover:border-[#b79279]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="mb-1.5 block text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]"
                  >
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full rounded-[8px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/65 dark:bg-[#2a1d12] p-3.5 text-[15px] leading-[1.6] text-[#322113] dark:text-[#f9f1e8] placeholder:text-[#745844]/65 dark:placeholder:text-[#b79279]/70 transition-colors"
                  />
                </div>

                {/* Clearly Visible Privacy Checkbox */}
                <div
                  className={`rounded-[12px] border p-4 transition-colors ${
                    errors.privacyAccepted
                      ? 'border-[#a94438] bg-[#fdebd3]/60 dark:bg-[#493524]/60'
                      : 'border-[#ddc3b0] dark:border-[#5c4331] bg-[#f9f1e8]/70 dark:bg-[#2a1d12]/70'
                  }`}
                >
                  <label className="flex cursor-pointer items-start gap-3.5">
                    <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                      <input
                        id="booking-privacy"
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => {
                          setPrivacyAccepted(e.target.checked);
                          if (errors.privacyAccepted) {
                            setErrors((prev) => ({ ...prev, privacyAccepted: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.privacyAccepted)}
                        className="peer sr-only"
                      />
                      <span className="flex h-5 w-5 items-center justify-center rounded-[5px] border-2 border-[#c8956c] bg-[#fff8f0] dark:bg-[#3a2a1c] transition-colors peer-checked:bg-[#c8956c] peer-focus-visible:ring-2 peer-focus-visible:ring-[#c8956c] peer-focus-visible:ring-offset-2">
                        {privacyAccepted && <Check className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />}
                      </span>
                    </span>

                    <span className="text-[13px] leading-[1.6] text-[#322113] dark:text-[#f9f1e8]">
                      <strong className="font-semibold">{t.privacyTitle}</strong> {t.privacyBody}
                    </span>
                  </label>

                  {errors.privacyAccepted && (
                    <p role="alert" className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#a94438] dark:text-[#f2a69c]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.privacyAccepted}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn-organic-primary h-[48px] w-full rounded-[8px] px-6 text-[14px] font-semibold tracking-[0.02em] cursor-pointer"
                >
                  {t.submitCta}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Stylized Vector Map + Direct Contact Details -> info@sititicino.ch */}
          <div className="lg:col-span-5 space-y-6">
            <MinusioVectorMap t={mapTranslations} />

            <div className="rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-6 space-y-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-start gap-3 group"
              >
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13px] font-semibold text-[#c8956c] group-hover:text-[#b79279] transition-colors">
                    {t.directEmailTitle}
                  </p>
                  <p className="text-[12px] text-[#888888] dark:text-[#b79279]">
                    {t.directEmailSub}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3 border-t border-[#ddc3b0]/60 dark:border-[#5c4331] pt-4">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8] tabular-nums">
                    {t.directHoursTitle}
                  </p>
                  <p className="text-[12px] text-[#888888] dark:text-[#b79279]">
                    {t.directHoursSub}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#ddc3b0]/60 dark:border-[#5c4331] pt-4">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13px] font-semibold text-[#322113] dark:text-[#f9f1e8]">
                    {t.directMapTitle}
                  </p>
                  <p className="text-[12px] text-[#888888] dark:text-[#b79279]">
                    {t.directMapSub}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Calm Reassurance Band: What Happens Next */}
        <div className="mx-auto mt-20 max-w-[1160px] border-t border-[#ddc3b0] dark:border-[#5c4331] pt-16">
          <OrganicReveal className="mx-auto mb-10 max-w-[540px] text-center">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.reassuranceEyebrow}
            </p>
            <h3 className="font-display text-[28px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[32px] text-balance">
              {t.reassuranceTitle}
            </h3>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.reassuranceSteps.map((step) => (
              <div
                key={step.number}
                className="border-t border-[#ddc3b0]/75 dark:border-[#5c4331] pt-5"
              >
                <span className="font-display mb-2 block text-[26px] font-normal leading-none text-[#c8956c] tabular-nums">
                  {step.number}
                </span>
                <h4 className="mb-2 text-[16px] font-semibold text-[#322113] dark:text-[#f9f1e8]">
                  {step.title}
                </h4>
                <p className="text-[14px] leading-[1.68] text-[#745844] dark:text-[#ddc3b0]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
