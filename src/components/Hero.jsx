import React, { useMemo, useState } from 'react';
import { formatApproxCeilMb } from '../data/useReleaseData';
import {
  Download,
  Play,
  Settings,
  FolderOpen,
  Plus,
  LayoutGrid,
  HelpCircle,
  Search,
  ShieldCheck,
  Info,
  Code2,
  Cpu,
  Layers,
} from 'lucide-react';

function detectPlatform() {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = (navigator.userAgent || '').toLowerCase();
  const plat = (navigator.platform || '').toLowerCase();
  if (/android|iphone|ipad|ipod|mobile/.test(ua)) return 'mobile';
  if (ua.includes('mac') || plat.includes('mac')) return 'macos';
  if (ua.includes('linux') || plat.includes('linux')) return 'linux';
  return 'windows';
}

const TRUST_ICONS = {
  mit: Code2,
  ram: Cpu,
  sha: ShieldCheck,
  loaders: Layers,
};

const TONE_CLASS = {
  emerald: 'text-brand-emerald',
  violet: 'text-brand-violetSoft',
  amber: 'text-amber-300',
  slate: 'text-slate-300',
};

const PREVIEW_TAB_KEYS = ['mods', 'worlds', 'servers', 'shaders'];

export default function Hero({ t, rustRelease, rustChannel, loading }) {
  const [activeTab, setActiveTab] = useState('mods');
  const platform = useMemo(() => detectPlatform(), []);

  const isLinux = platform === 'linux';
  const primaryPkg = isLinux ? rustRelease.linux : rustRelease.windows;
  const primaryLabel = isLinux ? t.hero.downloadLinux : t.hero.downloadWin;
  const secondaryPkg = isLinux ? rustRelease.windows : rustRelease.linux;
  const secondaryLabel = isLinux ? t.hero.altOsWin : t.hero.altOsLinux;
  const primaryApproxMb = formatApproxCeilMb(primaryPkg.sizeBytes || primaryPkg.size);
  const heroSubtitle = t.hero.subtitle.replace('{pkgSize}', String(primaryApproxMb));
  const osNotice =
    platform === 'macos'
      ? t.hero.macosNotice
      : platform === 'mobile'
        ? t.hero.mobileNotice
        : null;

  const activeRows = t.hero.previewRows[activeTab] || [];

  return (
    <section className="relative pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-surface-border overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Copy + Direct Download */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mcw-panel text-xs font-mono">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  rustChannel === 'pre' ? 'bg-amber-400' : 'bg-brand-emerald'
                }`}
                aria-hidden="true"
              />
              <span className="text-slate-200">{t.hero.badge}</span>
              <span className="text-brand-violetSoft font-semibold">{rustRelease.version}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                {t.hero.titlePrefix}{' '}
                <span className="text-brand-violetSoft">{t.hero.titleHighlight}</span>
              </h1>
              <p className="text-slate-300 text-base leading-relaxed">
                {heroSubtitle}
              </p>
            </div>

            {osNotice && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/35 text-xs sm:text-sm text-amber-200 leading-relaxed">
                <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{osNotice}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={primaryPkg.cdnUrl}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-brand-violet hover:bg-brand-violetHover text-white font-semibold text-sm flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{primaryLabel}</span>
                <span className="font-mono text-xs text-white/90">({primaryPkg.size})</span>
              </a>

              <a
                href={secondaryPkg.cdnUrl}
                className="min-h-[44px] px-4 py-2.5 rounded-xl mcw-interactive text-slate-100 hover:text-white font-medium text-sm flex items-center gap-1.5"
              >
                <span>{secondaryLabel}</span>
                <span className="font-mono text-xs text-slate-300">({secondaryPkg.size})</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <a
                href="#python-legacy"
                className="text-slate-300 hover:text-white underline decoration-surface-borderStrong underline-offset-4 transition-colors"
              >
                {t.hero.legacyLink}
              </a>
              {loading && (
                <span className="font-mono text-xs text-slate-400" aria-live="polite">
                  {t.hero.loading}
                </span>
              )}
            </div>
          </div>

          {/* Right Interactive Launcher UI Preview (MCW Rust Edition v1.4.0) */}
          <div className="lg:col-span-6 relative">
            <div
              className="hero-glow absolute -inset-6 -z-10 rounded-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="mcw-panel rounded-2xl overflow-hidden shadow-2xl"
              role="region"
              aria-label={t.hero.previewLabel}
            >
              {/* Decorative v1.4.0 Title Bar + Top Pill Bar */}
              <div
                className="px-3.5 py-2.5 border-b border-surface-border bg-surface-inset flex items-center justify-between gap-2"
                aria-hidden="true"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src="/mcw_launcher.png"
                    alt=""
                    width={24}
                    height={24}
                    className="w-6 h-6 rounded-md border border-surface-border bg-surface-panel p-0.5 shrink-0"
                  />
                  <div className="hidden xl:flex items-center gap-1 text-[10px] font-mono text-slate-300">
                    <span className="w-5 h-5 rounded-full mcw-card flex items-center justify-center">
                      &lt;
                    </span>
                    <span className="w-5 h-5 rounded-full mcw-card flex items-center justify-center">
                      &gt;
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 px-1 py-0.5 rounded-full bg-surface-panel border border-surface-border text-[10px] sm:text-[11px]">
                    <span className="px-2 py-0.5 rounded-full bg-brand-violet text-white font-semibold shrink-0">
                      Home
                    </span>
                    <span className="px-1.5 py-0.5 text-slate-300 shrink-0">Modpacks</span>
                    <span className="px-1.5 py-0.5 text-slate-300 hidden sm:inline shrink-0">
                      Versions
                    </span>
                    <span className="px-1.5 py-0.5 text-slate-300 hidden md:inline shrink-0">
                      Tournament
                    </span>
                    <span className="px-1.5 py-0.5 text-slate-300 hidden 2xl:inline shrink-0">
                      Logs
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-1.5 py-0.5 rounded-md bg-surface-panel border border-surface-border text-slate-300 flex items-center gap-1 text-[10px] font-mono">
                    <Search className="w-2.5 h-2.5" />
                    <span className="hidden xl:inline">Ctrl+K</span>
                  </span>
                  <span className="w-5 h-5 rounded-full bg-brand-violet/25 border border-brand-violet/50 text-[10px] font-mono text-violet-200 flex items-center justify-center">
                    M
                  </span>
                </div>
              </div>

              {/* Simulated Workspace Body */}
              <div className="flex min-h-[280px] bg-surface-canvas">
                {/* Left Instance Rail (v1.4.0) */}
                <div
                  className="w-12 border-r border-surface-border bg-surface-inset py-3 flex flex-col items-center justify-between shrink-0"
                  aria-hidden="true"
                >
                  <div className="space-y-2">
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center text-slate-300">
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </div>
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center text-slate-300">
                      <Plus className="w-3.5 h-3.5" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-brand-violet/25 border border-brand-violet flex items-center justify-center font-mono text-xs font-bold text-white">
                      F
                    </div>
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center font-mono text-xs text-slate-300">
                      B
                    </div>
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center font-mono text-xs text-slate-300">
                      1
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center text-slate-300">
                      <HelpCircle className="w-3.5 h-3.5" />
                    </div>
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center text-slate-300">
                      <Settings className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Instance Detail Area */}
                <div className="flex-1 min-w-0 p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2" aria-hidden="true">
                    <div className="min-w-0">
                      <div className="text-lg font-bold text-white leading-tight">
                        Fabric Survival
                      </div>
                      <div className="font-mono text-xs text-slate-400 mt-0.5">
                        MC 1.21.11 - Fabric - 48 mods
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-brand-violet/15 border border-brand-violet/40 text-violet-200 font-mono text-[11px] font-semibold inline-flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Protected</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-brand-emerald/15 border border-brand-emerald/35 text-brand-emerald font-mono text-[11px] font-semibold">
                        Ready
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="px-4 py-1.5 rounded-lg bg-brand-violet text-white text-xs font-semibold inline-flex items-center gap-1.5">
                      <Play className="w-3 h-3 fill-current" />
                      <span>Play</span>
                    </span>
                    <span className="p-1.5 rounded-lg mcw-card text-slate-300 inline-flex">
                      <FolderOpen className="w-3.5 h-3.5" />
                    </span>
                    <span className="p-1.5 rounded-lg mcw-card text-slate-300 inline-flex">
                      <Settings className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Interactive Floating Tabbed Panel */}
                  <div className="rounded-xl mcw-panel p-3 sm:p-3.5 space-y-3">
                    <div
                      role="tablist"
                      aria-label={t.hero.previewHint}
                      className="flex flex-wrap items-center gap-1"
                    >
                      {PREVIEW_TAB_KEYS.map((key) => {
                        const isSelected = activeTab === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            role="tab"
                            id={`hero-preview-tab-${key}`}
                            aria-selected={isSelected}
                            aria-controls={`hero-preview-panel-${key}`}
                            onClick={() => setActiveTab(key)}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                              isSelected
                                ? 'bg-brand-violet/25 border border-brand-violet text-white font-semibold'
                                : 'border border-transparent text-slate-300 hover:text-white hover:bg-surface-elevated'
                            }`}
                          >
                            {t.hero.previewTabs[key]}
                          </button>
                        );
                      })}
                    </div>

                    <div
                      role="tabpanel"
                      id={`hero-preview-panel-${activeTab}`}
                      aria-labelledby={`hero-preview-tab-${activeTab}`}
                      className="space-y-1.5 font-mono text-xs"
                    >
                      {activeRows.map((row) => (
                        <div
                          key={row.name}
                          className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg bg-surface-inset border border-surface-border"
                        >
                          <span className="text-slate-200 truncate">{row.name}</span>
                          <span
                            className={`shrink-0 font-semibold ${
                              TONE_CLASS[row.tone] || 'text-slate-300'
                            }`}
                          >
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-center text-xs text-slate-400">
              {t.hero.previewHint}
            </p>
          </div>
        </div>

        {/* Trust Strip */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-surface-border">
          {t.hero.trustItems.map((item) => {
            const Icon = TRUST_ICONS[item.key] || ShieldCheck;
            return (
              <li
                key={item.key}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl mcw-panel text-xs sm:text-sm font-medium text-slate-200"
              >
                <Icon className="w-4 h-4 text-brand-emerald shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
