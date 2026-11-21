import React, { useMemo } from 'react';
import { Download, Play, Settings, FolderOpen, Plus } from 'lucide-react';

export default function Hero({ t, rustRelease, rustChannel, loading }) {
  const isLinux = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const ua = (navigator.userAgent || '').toLowerCase();
    return ua.includes('linux') && !ua.includes('android');
  }, []);

  const primaryPkg = isLinux ? rustRelease.linux : rustRelease.windows;
  const primaryLabel = isLinux ? t.hero.downloadLinux : t.hero.downloadWin;
  const secondaryPkg = isLinux ? rustRelease.windows : rustRelease.linux;
  const secondaryLabel = isLinux ? t.hero.altOsWin : t.hero.altOsLinux;

  return (
    <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Copy + Direct Download */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mcw-panel text-xs font-mono">
              <span
                className={`w-2 h-2 rounded-full ${
                  rustChannel === 'pre' ? 'bg-amber-400' : 'bg-brand-emerald'
                }`}
              />
              <span className="text-slate-200">{t.hero.badge}</span>
              <span className="text-violet-300 font-semibold">{rustRelease.version}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                {t.hero.titlePrefix}{' '}
                <span className="text-violet-400">{t.hero.titleHighlight}</span>
              </h1>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={primaryPkg.cdnUrl}
                className="px-5 py-3 rounded-xl bg-brand-violet hover:bg-brand-violetSoft text-white font-semibold text-sm flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{primaryLabel}</span>
                <span className="font-mono text-xs text-violet-200">({primaryPkg.size})</span>
              </a>

              <a
                href={secondaryPkg.cdnUrl}
                className="px-4 py-3 rounded-xl mcw-card text-slate-200 hover:text-white font-medium text-sm transition-colors"
              >
                {secondaryLabel} ({secondaryPkg.size})
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <a
                href="#python-legacy"
                className="text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1"
              >
                <span>{t.hero.legacyLink}</span>
              </a>
              {loading && (
                <span className="font-mono text-slate-500">{t.hero.loading}</span>
              )}
            </div>
          </div>

          {/* Right Minimal Launcher UI Preview matching Rust Edition v2.2 */}
          <div className="lg:col-span-6">
            <div className="mcw-panel rounded-2xl overflow-hidden shadow-2xl">
              {/* Simulated Title Bar + Top Bar */}
              <div className="px-4 py-2.5 border-b border-surface-border bg-black flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/mcw_launcher.png"
                    alt=""
                    className="w-6 h-6 rounded-md border border-surface-border bg-surface-panel p-0.5"
                  />
                  <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                    <span className="w-5 h-5 rounded-full mcw-card flex items-center justify-center">&lt;</span>
                    <span className="w-5 h-5 rounded-full mcw-card flex items-center justify-center">&gt;</span>
                  </div>
                  <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-surface-panel border border-surface-border text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-violet text-white font-semibold">
                      Home
                    </span>
                    <span className="px-2 py-0.5 text-slate-400">Mod &amp; Modpacks</span>
                    <span className="px-2 py-0.5 text-slate-400 hidden sm:inline">Versions</span>
                    <span className="px-2 py-0.5 text-slate-400 hidden sm:inline">Logs</span>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-slate-500">{rustRelease.version}</span>
              </div>

              {/* Simulated Workspace Body */}
              <div className="flex min-h-[250px] bg-black">
                {/* Left Instance Rail */}
                <div className="w-12 border-r border-surface-border bg-surface-panel/70 py-3 flex flex-col items-center justify-between">
                  <div className="space-y-2.5">
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center text-slate-300">
                      <Plus className="w-3.5 h-3.5" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-brand-violet/25 border border-brand-violet flex items-center justify-center font-mono text-xs font-bold text-white">
                      F
                    </div>
                    <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center font-mono text-xs text-slate-400">
                      1
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-xl mcw-card flex items-center justify-center text-slate-400">
                    <Settings className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Instance Detail Area */}
                <div className="flex-1 p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-lg font-bold text-white">Fabric Survival</div>
                      <div className="font-mono text-[11px] text-slate-400">
                        MC 1.21.4 - Fabric - 48 mods
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-emerald/15 border border-brand-emerald/35 text-brand-emerald font-mono text-[11px] font-semibold">
                      Ready
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-4 py-1.5 rounded-lg bg-brand-violet text-white text-xs font-semibold flex items-center gap-1.5">
                      <Play className="w-3 h-3 fill-current" />
                      <span>Launch</span>
                    </span>
                    <span className="p-1.5 rounded-lg mcw-card text-slate-300">
                      <FolderOpen className="w-3.5 h-3.5" />
                    </span>
                    <span className="p-1.5 rounded-lg mcw-card text-slate-300">
                      <Settings className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Floating Tabbed Panel */}
                  <div className="rounded-xl mcw-panel p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-1 text-[11px]">
                      <span className="px-2.5 py-1 rounded-full bg-brand-violet/20 border border-brand-violet text-white font-semibold">
                        Mods (48)
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-slate-400">Worlds</span>
                      <span className="px-2.5 py-1 rounded-full text-slate-400">Servers &amp; LAN</span>
                      <span className="px-2.5 py-1 rounded-full text-slate-400">Shaders</span>
                    </div>
                    <div className="space-y-1.5 font-mono text-[11px] text-slate-300">
                      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-black border border-surface-border">
                        <span>sodium-fabric-0.6.9+mc1.21.4.jar</span>
                        <span className="text-brand-emerald">Enabled</span>
                      </div>
                      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-black border border-surface-border">
                        <span>fabric-api-0.119.2+1.21.4.jar</span>
                        <span className="text-brand-emerald">Enabled</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
