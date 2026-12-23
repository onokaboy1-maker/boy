import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/profile';
import { PageUrlLine } from './PageUrlLine';

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'PR & Media',
  'Graphic Design',
  'Events',
];

function ProjectVisual({ project }: { project: PortfolioProject }) {
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0D261D] p-7 text-white sm:p-8">
        <div className="flex items-center justify-between text-xs text-[#D4AF37]">
          <span>{project.specimenLabel || project.category}</span>
          <span className="tabular-nums">{project.year}</span>
        </div>
        <div>
          <div className="mb-4 h-[1px] w-14 bg-[#D4AF37]" aria-hidden="true" />
          <p className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
            {project.title}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/75 line-clamp-3">
            {project.summary}
          </p>
        </div>
        <div className="text-xs text-white/65">
          {project.client} · {project.role}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#133428]">
      <img
        src={project.image}
        alt={project.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
          project.imageClassName || 'object-cover object-center'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D261D]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
      />
    </div>
  );
}

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  const selectedIndex = selectedId
    ? filtered.findIndex((item) => item.id === selectedId)
    : -1;
  const selectedProject = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  useEffect(() => {
    if (!selectedProject) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedId(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (selectedIndex + 1) % filtered.length;
        setSelectedId(filtered[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (selectedIndex - 1 + filtered.length) % filtered.length;
        setSelectedId(filtered[prevIdx].id);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProject, selectedIndex, filtered]);

  return (
    <section
      id="portfolio"
      className="no-print bg-[#F4F6F4] py-20 lg:py-28 border-y border-[#0D261D]/8"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6A19]">
              Selected Portfolio
            </p>
            <h2 className="text-balance mt-3 font-display text-3xl font-semibold tracking-tight text-[#0D261D] sm:text-4xl lg:text-[2.75rem]">
              Case studies across media, print & live experiences.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio by discipline"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm bg-white p-1 border border-[#0D261D]/10"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6A19] ${
                    isActive
                      ? 'bg-[#0D261D] text-white'
                      : 'text-[#465850] hover:text-[#0D261D] hover:bg-[#F4F6F4]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => {
            const isHeroTile = activeCategory === 'All' && index === 0;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                className={`group flex h-full flex-col overflow-hidden rounded-sm border border-[#0D261D]/10 bg-white text-left transition-colors duration-200 hover:border-[#8C6A19]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D261D] cursor-pointer ${
                  isHeroTile ? 'md:col-span-2' : 'col-span-1'
                }`}
              >
                <div
                  className={`w-full overflow-hidden ${
                    isHeroTile ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <ProjectVisual project={project} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#465850]">
                      <span className="font-medium text-[#8C6A19]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.client}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#0D261D] transition-colors group-hover:text-[#1F4A39]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#465850] line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#0D261D]/10 pt-4 text-xs font-semibold text-[#0D261D]">
                    <span>{project.role}</span>
                    <span className="inline-flex items-center gap-1 text-[#8C6A19] transition-transform duration-150 group-hover:translate-x-0.5">
                      <span>View details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <PageUrlLine section="portfolio" tone="light" className="mt-12" />
      </div>

      {/* Fullscreen Case-Study Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071510]/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-sm bg-white shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar Controls */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0D261D]/10 bg-white/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs text-[#465850]">
                <span className="font-semibold text-[#8C6A19]">
                  {selectedProject.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {selectedIndex + 1} / {filtered.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous project"
                      onClick={() => {
                        const prevIdx =
                          (selectedIndex - 1 + filtered.length) % filtered.length;
                        setSelectedId(filtered[prevIdx].id);
                      }}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#0D261D]/15 text-[#0D261D] transition-colors hover:border-[#8C6A19] hover:text-[#8C6A19] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next project"
                      onClick={() => {
                        const nextIdx = (selectedIndex + 1) % filtered.length;
                        setSelectedId(filtered[nextIdx].id);
                      }}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#0D261D]/15 text-[#0D261D] transition-colors hover:border-[#8C6A19] hover:text-[#8C6A19] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#0D261D] text-white transition-colors hover:bg-[#1F4A39] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Visual Stage */}
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#133428]">
              <ProjectVisual project={selectedProject} />
            </div>

            {/* Details */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#465850]">
                <span>Client: {selectedProject.client}</span>
                <span aria-hidden="true">·</span>
                <span>Role: {selectedProject.role}</span>
              </div>

              <h3
                id="lightbox-title"
                className="mt-3 font-display text-3xl font-semibold text-[#0D261D] sm:text-4xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#0F1F19]">
                {selectedProject.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#0D261D]/10 pt-8 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.12em] text-[#8C6A19]">
                    Approach
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#465850]">
                    {selectedProject.approach}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.12em] text-[#8C6A19]">
                    Outcome
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#465850]">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[#0D261D]/10 pt-6">
                <h4 className="text-xs font-semibold tracking-[0.12em] text-[#8C6A19]">
                  Key Deliverables
                </h4>
                <p className="mt-2.5 text-sm text-[#0D261D]">
                  {selectedProject.deliverables.join('  ·  ')}
                </p>
              </div>

              <PageUrlLine section="portfolio" tone="light" className="mt-8" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
