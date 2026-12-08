import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';

export function SkillsPage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        sectionLabel={t.nav.skills}
        title={t.skills.pageTitle}
        subtitle={t.skills.pageSubtitle}
      />

      <section className="border-b border-slate-800/80 bg-[#08101D]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {t.skills.categories.map((category, index) => (
              <section
                key={category.id}
                className="rounded-xl border border-slate-800/90 bg-[#0D1729] p-6 sm:p-7"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-800/80 pb-4">
                  <h2 className="text-lg font-semibold text-white sm:text-xl">
                    {category.title}
                  </h2>
                  <span className="text-xs font-medium tabular-nums text-[#D4AF37]">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                  {category.description}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 rounded-lg border border-slate-800 bg-[#08101D] px-3.5 py-2.5 text-sm font-medium text-slate-100"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0A1323]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-800/90 bg-[#0D1729] p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                {t.skills.workflowHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.skills.workflowText}
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#08101D] transition-colors hover:bg-[#E5C158] whitespace-nowrap shrink-0"
            >
              <span>{t.skills.ctaButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
