import React, { useEffect, useState } from 'react';
import { Download, Github, Globe, Menu, X } from 'lucide-react';

export default function Navbar({ lang, setLang, t, rustRelease, rustChannel }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#download', label: t.nav.download },
    { href: '#features', label: t.nav.features },
    { href: '#compare', label: t.nav.compare },
    { href: '#faq', label: t.nav.faq },
  ];

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-surface-canvas/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#" className="flex items-center gap-3 rounded-xl min-h-[44px] pr-1">
          <img
            src="/mcw_launcher.png"
            alt="MCW Launcher"
            width={36}
            height={36}
            className="w-9 h-9 rounded-xl border border-surface-border bg-surface-panel p-0.5 object-contain shrink-0"
          />
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-bold text-sm sm:text-base text-white tracking-tight truncate">
              MCW Launcher
            </span>
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full border shrink-0 ${
                rustChannel === 'pre'
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                  : 'bg-brand-violet/20 text-violet-200 border-brand-violet/45'
              }`}
            >
              {rustRelease.version}
            </span>
          </div>
        </a>

        <nav
          aria-label={t.nav.ariaNav}
          className="hidden md:flex items-center gap-1 p-1 rounded-full mcw-panel"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:text-white hover:bg-surface-elevated transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            aria-label={t.nav.ariaLang}
            className="px-3 py-2 rounded-lg mcw-interactive text-xs font-mono text-slate-200 hover:text-white flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5 text-brand-violetSoft" aria-hidden="true" />
            <span className="uppercase">{lang}</span>
          </button>

          <a
            href="https://github.com/mahiru7229/mcw-launcher-rust"
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.ariaGithub}
            className="p-2 rounded-lg mcw-interactive text-slate-200 hover:text-white inline-flex items-center justify-center"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#download"
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-violet hover:bg-brand-violetHover text-white transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.download}</span>
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            aria-label={t.nav.ariaLang}
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-lg mcw-interactive text-xs font-mono text-slate-100 uppercase flex items-center justify-center gap-1"
          >
            <Globe className="w-3.5 h-3.5 text-brand-violetSoft" aria-hidden="true" />
            <span>{lang}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.ariaMenuClose : t.nav.ariaMenuOpen}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="min-w-[44px] min-h-[44px] rounded-lg mcw-interactive text-slate-100 flex items-center justify-center"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/60 md:hidden"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            id="mobile-nav-drawer"
            aria-label={t.nav.ariaNav}
            className="relative z-50 md:hidden border-t border-surface-border bg-surface-panel px-4 py-4 space-y-2 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-medium text-slate-100 hover:bg-surface-elevated transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-surface-border grid grid-cols-2 gap-2">
              <a
                href="https://github.com/mahiru7229/mcw-launcher-rust"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] px-3 rounded-xl mcw-interactive text-sm font-medium text-slate-100 flex items-center justify-center gap-2"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>{t.nav.githubLabel}</span>
              </a>
              <a
                href="#download"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] px-3 rounded-xl bg-brand-violet hover:bg-brand-violetHover text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.nav.download}</span>
              </a>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
