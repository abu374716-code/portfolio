import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { MediaSlot } from '../components/MediaSlot';
import { ProjectCard } from '../components/ProjectCard';

export function HomePage() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-800/80 bg-[#08101D]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#D4AF37] sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{t.home.kicker}</span>
            </p>

            <div className="mt-4">
              <p className="text-lg font-medium text-slate-200 sm:text-xl">
                {t.home.name}
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  /
                </span>
                <span className="text-[#E5C158]">{t.home.role}</span>
              </p>
              <h1 className="mt-3 max-w-2xl text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                {t.home.headline}
              </h1>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.home.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#08101D] transition-colors duration-150 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
              >
                <span>{t.home.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-[#0D1729] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#D4AF37]/60 hover:text-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
              >
                {t.home.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Right Column: Profile Photo */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <MediaSlot
              src={portfolioConfig.media.profilePhoto}
              alt={`${t.home.name} — ${t.meta.role}`}
              fallbackLabel={t.home.profilePlaceholderTitle}
              aspectClass="aspect-[4/5]"
              imgClassName="object-cover object-top"
              className="border-[#D4AF37]/30 shadow-2xl shadow-black/50"
            />
          </div>
        </div>
      </section>

      {/* Portfolio Navigation Pillars */}
      <section className="border-b border-slate-800/80 bg-[#0A1323]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {t.home.overviewHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {t.home.overviewIntro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.home.pillars.map((pillar) => (
              <div
                key={pillar.to}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D1729] p-6 transition-colors duration-200 hover:border-[#D4AF37]/40"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <Link
                    to={pillar.to}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E5C158] transition-colors hover:text-white"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Preview */}
      <section className="border-b border-slate-800/80 bg-[#08101D]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {t.home.featuredHeading}
              </h2>
              <p className="mt-2 max-w-xl text-base text-slate-300">
                {t.home.featuredSubheading}
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E5C158] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAllProjects}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.projects.items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Collaboration Callout */}
      <section className="bg-[#0A1323]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#D4AF37]/30 bg-[#0D1729] p-8 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {t.home.ctaBannerTitle}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-slate-300">
                {t.home.ctaBannerText}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#08101D] transition-colors hover:bg-[#E5C158] whitespace-nowrap shrink-0"
            >
              <span>{t.home.ctaBannerButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
