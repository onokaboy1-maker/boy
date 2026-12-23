import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import {
  CORE_SKILLS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
} from '../data/profile';
import { PageUrlLine } from './PageUrlLine';

interface ResumeSectionProps {
  onDownloadResume: () => void;
}

export function ResumeSection({ onDownloadResume }: ResumeSectionProps) {
  const [photoError, setPhotoError] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="no-print bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading + Download Actions */}
        <div className="flex flex-col gap-6 border-b border-[#0D261D]/12 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6A19]">
              Curriculum Vitae & Profile
            </p>
            <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-[#0D261D] sm:text-4xl lg:text-[2.75rem]">
              Experience grounded in communications, design & live events.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#0D261D] px-5 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1F4A39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6A19] cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#0D261D]/20 bg-white px-4 text-xs font-semibold tracking-wide text-[#0D261D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8C6A19] hover:text-[#8C6A19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6A19] cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print CV</span>
            </button>
          </div>
        </div>

        {/* Two-Column Profile + Experience Layout */}
        <div
          id="about"
          className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 scroll-mt-24"
        >
          {/* Left Column: Monogram / Portrait Plate + Education + Profile */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {/* Editorial Monogram Plate (or personal headshot when PROFILE.headshotUrl is set) */}
            <div className="overflow-hidden rounded-sm border border-[#D4AF37]/35 bg-[#0D261D] text-white">
              {PROFILE.headshotUrl && !photoError ? (
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={PROFILE.headshotUrl}
                    alt={PROFILE.fullName}
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-8 py-14 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-sm border border-[#D4AF37]/50">
                    <span className="font-display text-4xl font-semibold tracking-wider text-[#D4AF37]">
                      {PROFILE.shortMark}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#D4AF37]">{PROFILE.title}</p>
                  <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/70">
                    {PROFILE.location}
                  </p>
                </div>
              )}
            </div>

            {/* About Bio */}
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0D261D]">
                About the Practice
              </h3>
              <div className="mt-2.5 h-[1px] w-10 bg-[#D4AF37]" aria-hidden="true" />
              <p className="mt-4 text-[0.95rem] leading-relaxed text-[#465850]">
                {PROFILE.aboutSummary}
              </p>
            </div>

            {/* Education */}
            <div className="border-t border-[#0D261D]/10 pt-8">
              <h3 className="font-display text-2xl font-semibold text-[#0D261D]">
                Education & Credentials
              </h3>
              <div className="mt-5 space-y-6">
                {EDUCATION.map((item) => (
                  <div key={item.qualification}>
                    <p className="text-xs font-medium text-[#8C6A19]">
                      {item.period}
                    </p>
                    <h4 className="mt-1 font-semibold text-[#0D261D] text-[0.95rem]">
                      {item.qualification}
                    </h4>
                    <p className="mt-0.5 text-sm text-[#465850]">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#465850]">
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience Timeline + Skills Matrix */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0D261D]">
                Professional Experience
              </h3>
              <div className="mt-2.5 h-[1px] w-10 bg-[#D4AF37]" aria-hidden="true" />

              <div className="mt-8 divide-y divide-[#0D261D]/10">
                {EXPERIENCE.map((item) => (
                  <div key={`${item.role}-${item.period}`} className="py-7 first:pt-0 last:pb-0">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="font-display text-2xl font-semibold text-[#0D261D]">
                        {item.role}
                      </h4>
                      <span className="text-xs font-semibold text-[#8C6A19] tabular-nums whitespace-nowrap shrink-0">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#465850]">
                      {item.organization}
                      <span aria-hidden="true" className="mx-2">·</span>
                      {item.location}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#0F1F19]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C6A19]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Competencies */}
            <div className="border-t border-[#0D261D]/12 pt-10">
              <h3 className="font-display text-2xl font-semibold text-[#0D261D]">
                Core Competencies
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
                {Object.entries(CORE_SKILLS).map(([group, skills]) => (
                  <div key={group}>
                    <h4 className="text-xs font-semibold tracking-[0.1em] text-[#8C6A19]">
                      {group}
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#0F1F19]">
                      {skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <PageUrlLine section="resume" tone="light" className="mt-14" />
      </div>
    </section>
  );
}
