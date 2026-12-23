import { useState } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import { HERO_PILLARS, PROFILE } from '../data/profile';
import { PageUrlLine } from './PageUrlLine';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="no-print bg-[#0D261D] text-white"
    >
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF37]">
              {PROFILE.tagline}
            </p>

            <h1 className="text-balance mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[1.0625rem]">
              {PROFILE.heroSubheading}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-7 text-sm font-semibold text-[#0D261D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E0BF55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View Portfolio</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-transparent px-6 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Download CV</span>
              </button>
            </div>
          </div>

          {/* Right Framed Editorial Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] overflow-hidden rounded-sm border border-[#D4AF37]/30 bg-[#133428]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Executive leadership conference stage with dark green architectural panels and warm gold lighting"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#133428] p-10 text-center">
                  <span className="font-display text-6xl font-semibold tracking-wider text-[#D4AF37]">
                    {PROFILE.shortMark}
                  </span>
                  <p className="mt-4 text-sm text-white/75">{PROFILE.title}</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D261D]/75 via-[#0D261D]/15 to-transparent"
              />

              <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-7">
                <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
                  Communications Consultancy
                </p>
                <p className="mt-1 font-display text-xl font-medium text-white sm:text-2xl">
                  Boy Clintone Onoka — Strategy, Design & Events
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Practice Pillars Row Below Split */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/12 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.label} className="flex flex-col">
              <h2 className="font-display text-xl font-semibold text-[#D4AF37]">
                {pillar.label}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        <PageUrlLine tone="dark" className="mt-10" />
      </div>
    </section>
  );
}
