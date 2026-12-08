import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';

export function ServicesPage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        sectionLabel={t.nav.services}
        title={t.services.pageTitle}
        subtitle={t.services.pageSubtitle}
      />

      <section className="border-b border-slate-800/80 bg-[#08101D]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((service) => (
              <article
                key={service.number}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D1729] p-6 transition-colors duration-200 hover:border-[#D4AF37]/45"
              >
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#D4AF37] tabular-nums">
                    {service.number}
                  </p>
                  <h2 className="mt-2.5 text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5 text-sm text-slate-200">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0A1323]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#D4AF37]/30 bg-[#0D1729] p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold text-white">
                {t.services.collaborationHeading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-300">
                {t.services.collaborationText}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#08101D] transition-colors hover:bg-[#E5C158] whitespace-nowrap shrink-0"
            >
              <span>{t.services.collaborationButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
