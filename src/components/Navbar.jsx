import React, { useState } from 'react';
import { Download, Github, Globe, Menu, X } from 'lucide-react';

export default function Navbar({ lang, setLang, t, rustRelease, rustChannel }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#download', label: t.nav.download },
    { href: '#features', label: t.nav.features },
    { href: '#compare', label: t.nav.compare },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-black/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3">
          <img
            src="/mcw_launcher.png"
            alt="MCW Launcher"
            className="w-9 h-9 rounded-xl border border-surface-border bg-surface-panel p-0.5 object-contain"
          />
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm sm:text-base text-white tracking-tight">
              MCW Launcher
            </span>
            <span
              className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${
                rustChannel === 'pre'
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                  : 'bg-brand-violet/20 text-violet-300 border-brand-violet/40'
              }`}
            >
              {rustRelease.version}
            </span>
          </div>
        </a>

        {/* Pill Bar matching desktop launcher shell */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full mcw-panel">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-surface-elevated transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="px-2.5 py-1.5 rounded-lg mcw-card text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-violet-400" />
            <span className="uppercase">{lang}</span>
          </button>

          <a
            href="https://github.com/mahiru7229/mcw-launcher-rust"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg mcw-card text-slate-300 hover:text-white"
            title="GitHub (Rust Edition)"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="#download"
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-violet hover:bg-brand-violetSoft text-white transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.nav.download}</span>
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="px-2.5 py-1.5 rounded-lg mcw-card text-xs font-mono text-slate-300 uppercase"
          >
            {lang}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg mcw-card text-slate-200"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-surface-border bg-black px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-surface-panel"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
