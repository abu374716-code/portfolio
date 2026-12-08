import { Briefcase, GraduationCap, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';

export function ExperiencePage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        sectionLabel={t.nav.experience}
        title={t.experience.pageTitle}
        subtitle={t.experience.pageSubtitle}
      />

      {/* Work Experience */}
      <section className="border-b border-slate-800/80 bg-[#08101D]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex items-center gap-3">
            <Briefcase className="h-5 w-5 text-[#D4AF37]" />
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              {t.experience.workHeading}
            </h2>
          </div>

          <div className="mt-8 rounded-xl border border-slate-800/90 bg-[#0D1729] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {t.experience.companyName}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  {t.experience.roleFocus}
                </p>
              </div>

              <div className="shrink-0 rounded-lg border border-[#D4AF37]/35 bg-[#08101D] px-4 py-2 text-sm">
                <span className="text-slate-400">
                  {t.experience.durationLabel}:{' '}
                </span>
                <span className="font-semibold text-[#E5C158] tabular-nums">
                  {t.experience.durationValue}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-semibold tracking-wide text-slate-300">
                {t.experience.responsibilitiesHeading}
              </h4>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.experience.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#08101D] px-4 py-3 text-sm font-medium text-slate-100"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Training */}
      <section className="bg-[#0A1323]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-5 w-5 text-[#D4AF37]" />
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              {t.experience.educationHeading}
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {t.experience.educationItems.map((edu) => (
              <article
                key={edu.title}
                className="rounded-xl border border-slate-800/90 bg-[#0D1729] p-6 sm:p-7"
              >
                <p className="text-xs font-medium text-[#D4AF37]">
                  {edu.focus}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {edu.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {edu.institution}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
