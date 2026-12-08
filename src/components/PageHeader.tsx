interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ sectionLabel, title, subtitle }: PageHeaderProps) {
  return (
    <section className="border-b border-slate-800/80 bg-[#08101D]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-xs font-medium tracking-wider text-[#D4AF37]">
          {sectionLabel}
        </p>
        <h1 className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
