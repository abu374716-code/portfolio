import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { MediaSlot } from '../components/MediaSlot';
import { PageHeader } from '../components/PageHeader';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        sectionLabel={t.nav.about}
        title={t.about.pageTitle}
        subtitle={t.about.pageSubtitle}
      />

      <section className="border-b border-slate-800/80 bg-[#08101D]">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Portrait */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <MediaSlot
              src={portfolioConfig.media.profilePhoto}
              alt={`${t.home.name} — ${t.meta.role}`}
              fallbackLabel={t.home.profilePlaceholderTitle}
              aspectClass="aspect-[4/5]"
              imgClassName="object-cover object-top"
              className="border-[#D4AF37]/30 shadow-xl shadow-black/40"
            />
            <div className="mt-4 rounded-lg border border-slate-800/80 bg-[#0D1729] px-4 py-3 text-xs text-slate-400">
              <span className="font-medium text-slate-200">{t.meta.siteTitle}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{t.meta.role}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{t.meta.location}</span>
            </div>
          </div>

          {/* Bio Narrative */}
          <div className="lg:col-span-7">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {t.about.leadHeading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-300">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4 border-t border-slate-800/80 pt-8">
              <Link
                to="/skills"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#08101D] transition-colors hover:bg-[#E5C158] whitespace-nowrap shrink-0"
              >
                <span>{t.about.nextLinks.skills}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1729] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158] whitespace-nowrap shrink-0"
              >
                <span>{t.about.nextLinks.projects}</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1729] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158] whitespace-nowrap shrink-0"
              >
                <span>{t.about.nextLinks.contact}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Focus Areas */}
      <section className="bg-[#0A1323]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            {t.about.highlightsHeading}
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {t.about.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-800/90 bg-[#0D1729] p-6"
              >
                <h3 className="text-lg font-semibold text-[#E5C158]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
