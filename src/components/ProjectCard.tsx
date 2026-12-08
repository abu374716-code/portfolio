import { useState } from 'react';
import { ExternalLink, Play, X, FolderOpen } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectItem } from '../data/translations';
import { MediaSlot } from './MediaSlot';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage();
  const [showVideoModal, setShowVideoModal] = useState(false);

  const imageSrc = portfolioConfig.media[project.imageKey];

  const getExternalUrl = (): string => {
    if (project.actionType === 'website') {
      return portfolioConfig.projects.ilmBridgeWebsiteUrl;
    }
    if (project.actionType === 'video01') {
      return portfolioConfig.projects.videoSample01Url.trim();
    }
    return portfolioConfig.projects.videoSample02Url.trim();
  };

  const externalUrl = getExternalUrl();
  const isVideo = project.actionType !== 'website';
  const hasValidUrl = externalUrl.startsWith('http://') || externalUrl.startsWith('https://');

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D1729] transition-colors duration-200 hover:border-[#D4AF37]/45">
        <div className="relative">
          <MediaSlot
            src={imageSrc}
            alt={`${project.title} — ${project.placeholderLabel}`}
            fallbackLabel={project.placeholderLabel}
            aspectClass={isVideo ? 'aspect-video' : 'aspect-[16/10]'}
            className="rounded-none border-0 border-b border-slate-800/80"
            imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-medium text-[#D4AF37]">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.type}</span>
          </div>

          <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>

          <div className="mt-5 space-y-2 border-t border-slate-800/80 pt-4 text-xs">
            {project.creator && (
              <div className="flex items-baseline gap-2">
                <span className="font-medium text-slate-400">
                  {t.projects.creatorLabel}:
                </span>
                <span className="text-slate-200">{project.creator}</span>
              </div>
            )}
            <div>
              <span className="font-medium text-slate-400">
                {t.projects.toolsLabel}:{' '}
              </span>
              <span className="text-slate-300">
                {project.tools.join(' · ')}
              </span>
            </div>
          </div>

          <div className="mt-6 pt-1">
            {hasValidUrl ? (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#08101D] transition-colors duration-150 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
              >
                {isVideo ? (
                  <Play className="h-4 w-4 fill-current" />
                ) : (
                  <ExternalLink className="h-4 w-4" />
                )}
                <span>{project.actionLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowVideoModal(true)}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-5 py-2.5 text-sm font-semibold text-[#E5C158] transition-colors duration-150 hover:bg-[#D4AF37]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-4 w-4" />
                <span>{project.actionLabel}</span>
              </button>
            )}
          </div>
        </div>
      </article>

      {showVideoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
        >
          <div className="w-full max-w-md rounded-xl border border-slate-700/80 bg-[#0D1729] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C158]">
                  <FolderOpen className="h-5 w-5" />
                </div>
                <h4
                  id={`modal-title-${project.id}`}
                  className="text-base font-semibold text-white"
                >
                  {t.projects.videoNoticeTitle}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                aria-label={t.projects.videoNoticeClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {t.projects.videoNoticeBody}
            </p>

            <div className="mt-4 rounded-lg border border-slate-800 bg-[#08101D] p-3.5 text-xs leading-relaxed text-slate-300">
              {t.projects.videoNoticeConfigHint}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#08101D] transition-colors hover:bg-[#E5C158] cursor-pointer"
              >
                {t.projects.videoNoticeClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
