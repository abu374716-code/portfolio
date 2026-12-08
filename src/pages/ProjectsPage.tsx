import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { ProjectCard } from '../components/ProjectCard';

export function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        sectionLabel={t.nav.projects}
        title={t.projects.pageTitle}
        subtitle={t.projects.pageSubtitle}
      />

      <section className="border-b border-slate-800/80 bg-[#08101D]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {t.projects.items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0A1323]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 rounded-xl border border-slate-800 bg-[#0D1729] p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">
                {t.projects.placeholderGuideTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {t.projects.placeholderGuideBody}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
