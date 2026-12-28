import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

export default function Footer({ t, rustRelease }) {
  return (
    <footer className="bg-surface-canvas py-10 text-sm text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/mcw_launcher.png"
                alt=""
                width={28}
                height={28}
                className="w-7 h-7 rounded-lg border border-surface-border bg-surface-panel p-0.5"
              />
              <span className="font-bold text-sm text-white">MCW Launcher</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface-panel border border-surface-border text-brand-violetSoft">
                {rustRelease.version}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-md">{t.footer.desc}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="https://github.com/mahiru7229/mcw-launcher-rust"
                target="_blank"
                rel="noreferrer"
                className="min-h-[40px] px-3 py-1.5 rounded-lg mcw-interactive text-slate-200 hover:text-white inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Rust Repo</span>
              </a>
              <a
                href="https://github.com/mahiru7229/mcw-launcher"
                target="_blank"
                rel="noreferrer"
                className="min-h-[40px] px-3 py-1.5 rounded-lg mcw-interactive text-slate-200 hover:text-white inline-flex items-center gap-1.5 font-mono text-xs"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Python Repo</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-6 md:flex md:justify-end">
            <div className="space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
                {t.footer.links}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <a
                    href="https://github.com/mahiru7229/mcw-launcher-rust/releases"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{t.footer.releases}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/mahiru7229/mcw-launcher/releases"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{t.footer.pythonReleases}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://mcw-download.pages.dev/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{t.footer.cdnHub}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/mahiru7229/mcw-launcher-rust/blob/main/SECURITY.md"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{t.footer.security}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/mahiru7229/mcw-launcher-rust/issues"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{t.footer.issues}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl mcw-panel text-xs text-slate-300 leading-relaxed">
          <strong className="text-white font-mono uppercase mr-2">
            {t.footer.disclaimerTitle}:
          </strong>
          <span>{t.footer.disclaimer}</span>
        </div>

        <div className="pt-4 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 font-mono">
          <span>&copy; 2026 MCW Launcher</span>
          <span>{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
