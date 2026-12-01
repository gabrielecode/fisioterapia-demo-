import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LocalizedTeamMember, TranslationBundle } from '../i18n/translations';
import { OrganicReveal } from './MotionPrimitives';

interface TeamSectionProps {
  t: TranslationBundle['teamSection'];
  onSelectTherapist: (member: LocalizedTeamMember) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ t, onSelectTherapist }) => {
  const leadMember = t.members.find((m) => m.featured) ?? t.members[0];
  const collaborators = t.members.filter((m) => m.id !== leadMember.id);

  return (
    <section id="team" className="relative pt-10 pb-24 lg:pt-12 lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
        {/* Centered Intro */}
        <OrganicReveal className="mx-auto mb-16 max-w-[560px] text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
            {t.eyebrow}
          </p>
          <h2 className="font-display mb-5 text-[34px] font-normal leading-[1.2] tracking-[-0.01em] text-[#322113] dark:text-[#f9f1e8] sm:text-[40px] text-balance">
            {t.title}
          </h2>
          <p className="text-[16px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
            {t.description}
          </p>
        </OrganicReveal>

        {/* Featured Lead Practitioner (Asymmetric Editorial Block) */}
        <OrganicReveal className="mb-14">
          <div className="rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-7 sm:p-10">
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
              <div className="flex flex-col items-center md:col-span-4 md:pt-2">
                <div className="wellness-ring-frame group h-[156px] w-[156px] overflow-hidden">
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#fdebd3] dark:bg-[#2a1d12]">
                    <img
                      src={leadMember.imageUrl}
                      alt={leadMember.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-8">
                <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#888888] dark:text-[#b79279]">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c8956c]">
                    {leadMember.role}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{leadMember.experienceYears}</span>
                </div>

                <h3 className="font-display mb-1.5 text-[30px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8]">
                  {leadMember.name}
                </h3>

                <p className="mb-4 text-[13px] font-medium text-[#745844] dark:text-[#ddc3b0]">
                  {leadMember.credentials}
                </p>

                <blockquote className="font-display mb-4 border-y border-[#ddc3b0]/70 dark:border-[#5c4331] py-3 text-[21px] italic leading-[1.35] text-[#322113] dark:text-[#f9f1e8]">
                  {leadMember.quote}
                </blockquote>

                <p className="mb-3 text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
                  {leadMember.bio}
                </p>

                <p className="mb-5 text-[14px] leading-[1.7] text-[#745844]/95 dark:text-[#ddc3b0]/95">
                  {leadMember.bioExtended}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-4 text-[13px]">
                  <div className="space-y-1.5">
                    <p className="text-[#322113] dark:text-[#f9f1e8]">
                      <span className="text-[#888888] dark:text-[#b79279]">{t.focusLabel}: </span>
                      {leadMember.specialties.join(' · ')}
                    </p>
                    <p className="text-[#745844] dark:text-[#ddc3b0]">
                      <span className="text-[#888888] dark:text-[#b79279]">{t.educationLabel}: </span>
                      {leadMember.education}
                    </p>
                    <p className="text-[#888888] dark:text-[#b79279]">
                      {t.languagesLabel}: {leadMember.languages} · {t.scheduleLabel}: {leadMember.schedule}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTherapist(leadMember)}
                    className="btn-organic-ghost group inline-flex items-center gap-2 rounded-[7px] px-4 py-2 text-[13px] font-medium cursor-pointer"
                  >
                    <span>{t.bookWithPrefix} Elena</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </OrganicReveal>

        {/* Collaborating Specialists (2-Column Balanced Row) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {collaborators.map((member, index) => (
            <OrganicReveal
              key={member.id}
              delay={index * 0.08}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <div className="wellness-ring-frame group h-[132px] w-[132px] shrink-0 overflow-hidden">
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#fdebd3] dark:bg-[#2a1d12]">
                    <img
                      src={member.imageUrl}
                      alt={member.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c8956c]">
                    {member.role}
                  </p>
                  <h3 className="font-display mb-1 text-[26px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8]">
                    {member.name}
                  </h3>
                  <p className="mb-3 text-[12px] text-[#888888] dark:text-[#b79279]">
                    {member.credentials} · {member.experienceYears}
                  </p>

                  <blockquote className="font-display mb-3 text-[19px] italic leading-[1.35] text-[#322113] dark:text-[#f9f1e8]">
                    {member.quote}
                  </blockquote>

                  <p className="mb-3 text-[14px] leading-[1.68] text-[#745844] dark:text-[#ddc3b0]">
                    {member.bio}
                  </p>

                  <p className="mb-4 text-[13px] leading-[1.65] text-[#745844]/95 dark:text-[#ddc3b0]/95">
                    {member.bioExtended}
                  </p>

                  <div className="space-y-1.5 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-3.5 text-[12px]">
                    <p className="text-[#322113] dark:text-[#f9f1e8]">
                      <span className="text-[#888888] dark:text-[#b79279]">{t.specialtiesLabel}: </span>
                      {member.specialties.join(' · ')}
                    </p>
                    <p className="text-[#745844] dark:text-[#ddc3b0]">
                      <span className="text-[#888888] dark:text-[#b79279]">{t.educationLabel}: </span>
                      {member.education}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-1.5 sm:justify-between">
                      <span className="text-[#888888] dark:text-[#b79279]">
                        {member.languages} · {member.schedule}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectTherapist(member)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#c8956c] hover:text-[#b79279] transition-colors cursor-pointer"
                      >
                        <span>
                          {t.bookWithPrefix} {member.name.split(' ')[0]}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </OrganicReveal>
          ))}
        </div>

        {/* Interdisciplinary Collaboration Band */}
        <div className="mt-24 rounded-[24px] bg-[#fdebd3]/65 dark:bg-[#332417] p-8 sm:p-12">
          <OrganicReveal className="mx-auto mb-12 max-w-[580px] text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8956c]">
              {t.collaborationEyebrow}
            </p>
            <h3 className="font-display mb-4 text-[30px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8] sm:text-[36px] text-balance">
              {t.collaborationTitle}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#745844] dark:text-[#ddc3b0]">
              {t.collaborationDescription}
            </p>
          </OrganicReveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.collaborations.map((collab) => (
              <div
                key={collab.title}
                className="rounded-[18px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-6"
              >
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c8956c]">
                  {collab.pair}
                </p>
                <h4 className="font-display mb-2.5 text-[22px] font-normal leading-[1.24] text-[#322113] dark:text-[#f9f1e8]">
                  {collab.title}
                </h4>
                <p className="text-[14px] leading-[1.68] text-[#745844] dark:text-[#ddc3b0]">
                  {collab.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
