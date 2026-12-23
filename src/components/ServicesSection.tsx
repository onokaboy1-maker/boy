import { SERVICES } from '../data/profile';
import { PageUrlLine } from './PageUrlLine';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="no-print bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6A19]">
              Advisory & Execution
            </p>
            <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-[#0D261D] sm:text-4xl lg:text-[2.75rem]">
              Services tailored to how audiences see, read, and experience you.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#465850] lg:ml-auto lg:max-w-sm">
              Available for project-based engagements, monthly communications retainers, and end-to-end event leadership.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-[#0D261D]/12 pt-12 md:grid-cols-3 md:gap-10">
          {SERVICES.map((service) => (
            <article key={service.number} className="flex flex-col">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-2xl font-semibold text-[#8C6A19] tabular-nums">
                  {service.number}
                </span>
                <h3 className="font-display text-2xl font-semibold leading-snug text-[#0D261D]">
                  {service.title}
                </h3>
              </div>

              <div className="mt-4 h-[1px] w-12 bg-[#D4AF37]" aria-hidden="true" />

              <p className="mt-5 text-[0.95rem] leading-relaxed text-[#465850]">
                {service.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#0D261D]/10 pt-5 text-sm text-[#0F1F19]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C6A19]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <PageUrlLine section="services" tone="light" className="mt-14" />
      </div>
    </section>
  );
}
