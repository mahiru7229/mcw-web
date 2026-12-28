import React, { useMemo } from 'react';
import { Download, ExternalLink } from 'lucide-react';

export default function BottomCta({ t, rustRelease }) {
  const isLinux = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const ua = (navigator.userAgent || '').toLowerCase();
    return ua.includes('linux') && !ua.includes('android');
  }, []);

  const primaryPkg = isLinux ? rustRelease.linux : rustRelease.windows;
  const primaryLabel = isLinux ? t.hero.downloadLinux : t.hero.downloadWin;
  const ctaTitle = t.bottomCta.title.replace('{version}', rustRelease.version);

  return (
    <section className="py-16 border-b border-surface-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mcw-panel rounded-2xl p-6 sm:p-10 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {ctaTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            {t.bottomCta.subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={primaryPkg.cdnUrl}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-brand-violet hover:bg-brand-violetHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{primaryLabel}</span>
              <span className="font-mono text-xs text-white/90">({primaryPkg.size})</span>
            </a>
            <a
              href={rustRelease.htmlUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-xl mcw-interactive text-slate-100 hover:text-white font-medium text-sm inline-flex items-center gap-2"
            >
              <span>{t.bottomCta.secondaryBtn}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
