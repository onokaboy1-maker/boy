import {
  CORE_SKILLS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
} from '../data/profile';
import { getSiteUrl } from '../utils/getSiteUrl';

/**
 * Clean, print-only A4 curriculum vitae layout triggered by window.print().
 */
export function PrintCvSheet() {
  const siteUrl = getSiteUrl();

  return (
    <div className="hidden print-only-cv bg-white text-[#0F1F19]">
      <header className="border-b-2 border-[#D4AF37] bg-[#0D261D] px-8 py-6 text-white">
        <h1 className="font-display text-3xl font-bold">{PROFILE.fullName}</h1>
        <p className="mt-1 text-sm text-[#D4AF37]">
          {PROFILE.title} · {PROFILE.tagline}
        </p>
        <p className="mt-2 text-xs text-white/85">
          {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
        </p>
        <p className="mt-1 text-xs font-medium text-[#D4AF37] break-all">
          {siteUrl}
        </p>
      </header>

      <div className="space-y-6 px-8 pt-6 pb-16">
        <section>
          <h2 className="border-b border-[#D4AF37] pb-1 font-display text-xl font-semibold text-[#0D261D]">
            Executive Profile
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#0F1F19]">
            {PROFILE.aboutSummary}
          </p>
        </section>

        <section>
          <h2 className="border-b border-[#D4AF37] pb-1 font-display text-xl font-semibold text-[#0D261D]">
            Professional Experience
          </h2>
          <div className="mt-3 space-y-4">
            {EXPERIENCE.map((item) => (
              <div key={`${item.role}-${item.period}`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-bold text-[#0D261D]">{item.role}</h3>
                  <span className="text-xs font-semibold text-[#8C6A19]">
                    {item.period}
                  </span>
                </div>
                <p className="text-xs italic text-[#465850]">
                  {item.organization} · {item.location}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#0F1F19]">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b border-[#D4AF37] pb-1 font-display text-xl font-semibold text-[#0D261D]">
            Education & Credentials
          </h2>
          <div className="mt-3 space-y-2">
            {EDUCATION.map((edu) => (
              <div key={edu.qualification}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xs font-bold text-[#0D261D]">
                    {edu.qualification}
                  </h3>
                  <span className="text-xs text-[#8C6A19]">{edu.period}</span>
                </div>
                <p className="text-xs text-[#465850]">
                  {edu.institution} — {edu.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b border-[#D4AF37] pb-1 font-display text-xl font-semibold text-[#0D261D]">
            Core Competencies
          </h2>
          <div className="mt-3 grid grid-cols-3 gap-4 text-xs">
            {Object.entries(CORE_SKILLS).map(([group, skills]) => (
              <div key={group}>
                <h3 className="font-bold text-[#0D261D]">{group}</h3>
                <ul className="mt-1 space-y-0.5 text-[#465850]">
                  {skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Repeats at the bottom of every printed CV page */}
      <footer className="print-cv-footer border-t border-[#D4AF37]/60 bg-white px-8 py-2.5 text-[9.5pt] text-[#465850]">
        <div className="flex items-center justify-between gap-4">
          <span>{PROFILE.fullName} — Curriculum Vitae</span>
          <span className="font-medium text-[#8C6A19] break-all">{siteUrl}</span>
        </div>
      </footer>
    </div>
  );
}
