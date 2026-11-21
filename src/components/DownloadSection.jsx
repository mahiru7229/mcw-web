import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, ShieldCheck, ChevronDown, Terminal } from 'lucide-react';

export default function DownloadSection({
  t,
  rustRelease,
  rustStable,
  rustPre,
  rustChannel,
  setRustChannel,
  pythonRelease,
}) {
  const [showNotes, setShowNotes] = useState(false);
  const [showPython, setShowPython] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#python-legacy') {
        setShowPython(true);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const hasBothChannels = Boolean(rustStable && rustPre);

  return (
    <section id="download" className="py-16 border-b border-surface-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.download.title}
          </h2>
          <p className="text-sm text-slate-400">{t.download.subtitle}</p>
        </div>

        {/* Primary Card: MCW Launcher Rust Edition */}
        <div className="mcw-panel rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/mcw_launcher.png"
                alt=""
                className="w-10 h-10 rounded-xl border border-surface-border bg-black p-1"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-white">MCW Launcher: Rust Edition</h3>
                  <span className="px-2 py-0.5 rounded-full bg-brand-emerald/15 border border-brand-emerald/35 text-brand-emerald text-[11px] font-mono font-semibold">
                    {t.download.rustBadge}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-black border border-surface-border text-violet-300 text-[11px] font-mono">
                    {rustRelease.version}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Windows 10/11 (x64) &amp; Linux (x64) - Zero Python/Qt runtime
                </p>
              </div>
            </div>

            {hasBothChannels && (
              <div className="flex items-center gap-1 p-1 rounded-xl bg-black border border-surface-border font-mono text-xs self-start">
                <button
                  onClick={() => setRustChannel('stable')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    rustChannel === 'stable'
                      ? 'bg-brand-violet text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.download.channelStable}
                </button>
                <button
                  onClick={() => setRustChannel('pre')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    rustChannel === 'pre'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.download.channelPre}
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Windows Card */}
            <div className="mcw-card rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-violet-300 font-semibold">WINDOWS X64</span>
                  <span className="text-slate-400">{rustRelease.windows.size}</span>
                </div>
                <h4 className="font-bold text-white text-base">{t.download.winTitle}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{t.download.winDesc}</p>
                <div className="text-[11px] font-mono text-slate-500 truncate pt-1">
                  {rustRelease.windows.filename}
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-surface-border">
                <a
                  href={rustRelease.windows.cdnUrl}
                  className="w-full py-2.5 px-4 rounded-xl bg-brand-violet hover:bg-brand-violetSoft text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.download.cdnBtn} ({rustRelease.windows.size})</span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={rustRelease.windows.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-1.5 px-3 rounded-lg bg-black border border-surface-border hover:border-slate-500 text-xs font-mono text-slate-300 hover:text-white flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>{t.download.mirrorBtn}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={rustRelease.sha256Url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-1.5 px-3 rounded-lg bg-black border border-surface-border hover:border-slate-500 text-xs font-mono text-slate-300 hover:text-white flex items-center justify-center gap-1 transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                    <span>{t.download.shaBtn}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Linux Card */}
            <div className="mcw-card rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-violet-300 font-semibold">LINUX X64</span>
                  <span className="text-slate-400">{rustRelease.linux.size}</span>
                </div>
                <h4 className="font-bold text-white text-base">{t.download.linuxTitle}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{t.download.linuxDesc}</p>
                <div className="mt-1 px-2.5 py-1.5 rounded-lg bg-black border border-surface-border text-[11px] font-mono text-slate-400 flex items-center gap-2 truncate">
                  <Terminal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="truncate">tar -xzf {rustRelease.linux.filename} &amp;&amp; ./mcw-desktop</span>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-surface-border">
                <a
                  href={rustRelease.linux.cdnUrl}
                  className="w-full py-2.5 px-4 rounded-xl bg-brand-violet hover:bg-brand-violetSoft text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.download.cdnBtn} ({rustRelease.linux.size})</span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={rustRelease.linux.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-1.5 px-3 rounded-lg bg-black border border-surface-border hover:border-slate-500 text-xs font-mono text-slate-300 hover:text-white flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>{t.download.mirrorBtn}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={rustRelease.sha256Url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-1.5 px-3 rounded-lg bg-black border border-surface-border hover:border-slate-500 text-xs font-mono text-slate-300 hover:text-white flex items-center justify-center gap-1 transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
                    <span>{t.download.shaBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable release notes */}
          <div className="pt-2 border-t border-surface-border">
            <button
              onClick={() => setShowNotes(!showNotes)}
              className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showNotes ? 'rotate-180' : ''}`} />
              <span>{t.download.notesTitle} ({rustRelease.version})</span>
            </button>
            {showNotes && (
              <div className="mt-3 p-4 rounded-xl bg-black border border-surface-border text-xs text-slate-300 leading-relaxed whitespace-pre-line font-mono">
                {rustRelease.notes}
              </div>
            )}
          </div>
        </div>

        {/* Secondary Section: Python Edition (Optional Legacy) */}
        <div id="python-legacy" className="mcw-panel rounded-2xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-slate-200">{t.download.pythonTitle}</h3>
                <span className="px-2 py-0.5 rounded bg-surface-elevated border border-surface-border text-slate-400 text-[10px] font-mono">
                  {t.download.pythonBadge}
                </span>
                <span className="text-xs font-mono text-slate-400">{pythonRelease.version}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{t.download.pythonDesc}</p>
            </div>

            <button
              onClick={() => setShowPython(!showPython)}
              className="px-3.5 py-2 rounded-lg mcw-card text-xs font-medium text-slate-200 hover:text-white flex items-center gap-1.5 self-start shrink-0"
            >
              <span>{showPython ? t.download.pythonHide : t.download.pythonShow}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showPython ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {showPython && (
            <div className="space-y-4 pt-4 border-t border-surface-border">
              <div className="p-3 rounded-xl bg-brand-emerald/10 border border-brand-emerald/30 text-xs text-emerald-300 leading-relaxed">
                {t.download.pythonMigrationTip}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl bg-black border border-surface-border p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-200">
                      Windows x64 ({pythonRelease.windows.size})
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 truncate">
                      {pythonRelease.windows.filename}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={pythonRelease.windows.cdnUrl}
                      className="px-3 py-1.5 rounded-lg mcw-card text-xs font-semibold text-white"
                    >
                      CDN
                    </a>
                    <a
                      href={pythonRelease.windows.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-panel border border-surface-border text-xs font-mono text-slate-300 hover:text-white"
                    >
                      GitHub
                    </a>
                  </div>
                </div>

                <div className="rounded-xl bg-black border border-surface-border p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-200">
                      Linux x64 ({pythonRelease.linux.size})
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 truncate">
                      {pythonRelease.linux.filename}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={pythonRelease.linux.cdnUrl}
                      className="px-3 py-1.5 rounded-lg mcw-card text-xs font-semibold text-white"
                    >
                      CDN
                    </a>
                    <a
                      href={pythonRelease.linux.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1.5 rounded-lg bg-surface-panel border border-surface-border text-xs font-mono text-slate-300 hover:text-white"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <a
                  href={pythonRelease.hotfixManifestUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-slate-400 hover:text-slate-200"
                >
                  {t.download.hotfixLink} →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
