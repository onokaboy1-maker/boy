import { EVENT_PARTNERS, LEADERSHIP_HIGHLIGHTS } from '../data/profile';
import { PageUrlLine } from './PageUrlLine';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="no-print bg-[#0D261D] py-20 text-white lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37]">
              Leadership & Service
            </p>
            <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Leading communities, building partnerships & delivering impact.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-white/75 lg:ml-auto lg:max-w-sm">
              From serving in student council to chairing the Multimedia University Christian Union for two academic years, leadership shapes how I communicate and execute.
            </p>
          </div>
        </div>

        {/* 3-Column Editorial Leadership Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/12 pt-12 md:grid-cols-3 md:gap-8">
          {LEADERSHIP_HIGHLIGHTS.map((item) => (
            <article key={item.role} className="flex flex-col">
              <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">
                {item.period}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-white">
                {item.role}
              </h3>
              <p className="mt-1 text-sm text-white/65">{item.organization}</p>

              <div className="mt-4 h-[1px] w-12 bg-[#D4AF37]/70" aria-hidden="true" />

              <p className="mt-4 text-sm leading-relaxed text-white/80">
                {item.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm leading-snug text-white/85">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Corporate & Community Partners Secured */}
        <div className="mt-14 border-t border-white/12 pt-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37]">
            Partners Secured — Multimedia University Christian Union Worship Night
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {EVENT_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="rounded-sm border border-[#D4AF37]/25 bg-[#133428] px-6 py-5"
              >
                <p className="font-display text-xl font-semibold text-white">
                  {partner.name}
                </p>
                <p className="mt-1 text-xs text-white/65">{partner.context}</p>
              </div>
            ))}
          </div>
        </div>

        <PageUrlLine section="leadership" tone="dark" className="mt-12" />
      </div>
    </section>
  );
}
