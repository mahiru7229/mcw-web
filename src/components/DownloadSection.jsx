import React, { useEffect, useRef, useState } from 'react';
import { formatApproxCeilMb } from '../data/useReleaseData';
import {
  Download,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  Terminal,
  Copy,
  Check,
} from 'lucide-react';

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
  const [copiedLinux, setCopiedLinux] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#python-legacy') {
        setShowPython(true);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const hasBothChannels = Boolean(rustStable && rustPre);
  const linuxCmd = `tar -xzf ${rustRelease.linux.filename} && ./mcw-launcher-linux-x64/mcw-launcher`;
  const pyWinApprox = formatApproxCeilMb(pythonRelease.windows.sizeBytes || pythonRelease.windows.size);
  const pyLinuxApprox = formatApproxCeilMb(pythonRelease.linux.sizeBytes || pythonRelease.linux.size);
  const pythonDesc = t.download.pythonDesc.replace('{pyRange}', `${pyWinApprox}-${pyLinuxApprox}`);

  const handleCopyLinuxCmd = async () => {
    try {
      await navigator.clipboard.writeText(linuxCmd);
      setCopiedLinux(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = linuxCmd;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedLinux(true);
      } catch {
        setCopiedLinux(false);
      }
      document.body.removeChild(textarea);
    }
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedLinux(false), 2000);
  };

  return (
    <section id="download" className="scroll-mt-20 py-16 border-b border-surface-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.download.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">{t.download.subtitle}</p>
        </div>

        {/* Primary Card: MCW Launcher Rust Edition */}
        <div className="mcw-panel rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/mcw_launcher.png"
                alt=""
                width={40}
                height={40}
                className="w-10 h-10 rounded-xl border border-surface-border bg-surface-inset p-1 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-white">MCW Launcher: Rust Edition</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-emerald/15 border border-brand-emerald/35 text-brand-emerald text-xs font-mono font-semibold">
                    {t.download.rustBadge}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-inset border border-surface-border text-brand-violetSoft text-xs font-mono">
                    {rustRelease.version}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Windows 10/11 (x64) &amp; Linux (x64) - Zero Python/Qt runtime
                </p>
              </div>
            </div>

            {hasBothChannels && (
              <div
                role="group"
                aria-label={t.download.channelAria}
                className="flex items-center gap-1 p-1 rounded-xl bg-surface-inset border border-surface-border font-mono text-xs self-start shrink-0"
              >
                <button
                  type="button"
                  aria-pressed={rustChannel === 'stable'}
                  onClick={() => setRustChannel('stable')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    rustChannel === 'stable'
                      ? 'bg-brand-violet text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.download.channelStable}
                </button>
                <button
                  type="button"
                  aria-pressed={rustChannel === 'pre'}
                  onClick={() => setRustChannel('pre')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    rustChannel === 'pre'
                      ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.download.channelPre}
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Windows Card (static container) */}
            <div className="mcw-card rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-brand-violetSoft font-semibold">WINDOWS X64</span>
                  <span className="text-slate-300">{rustRelease.windows.size}</span>
                </div>
                <h4 className="font-bold text-white text-base">{t.download.winTitle}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{t.download.winDesc}</p>
                <div className="text-xs font-mono text-slate-400 truncate pt-1">
                  {rustRelease.windows.filename}
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-surface-border">
                <a
                  href={rustRelease.windows.cdnUrl}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-brand-violet hover:bg-brand-violetHover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t.download.cdnBtn} ({rustRelease.windows.size})
                  </span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={rustRelease.windows.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] py-2 px-3 rounded-lg bg-surface-inset border border-surface-border hover:border-brand-violet text-xs font-mono text-slate-200 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{t.download.mirrorBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={rustRelease.sha256Url}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] py-2 px-3 rounded-lg bg-surface-inset border border-surface-border hover:border-brand-violet text-xs font-mono text-slate-200 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald shrink-0" aria-hidden="true" />
                    <span>{t.download.shaBtn}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Linux Card (static container) */}
            <div className="mcw-card rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-brand-violetSoft font-semibold">LINUX X64</span>
                  <span className="text-slate-300">{rustRelease.linux.size}</span>
                </div>
                <h4 className="font-bold text-white text-base">{t.download.linuxTitle}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{t.download.linuxDesc}</p>
                <div className="mt-1 pl-3 pr-1.5 py-1.5 rounded-lg bg-surface-inset border border-surface-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Terminal className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    <code className="text-xs font-mono text-slate-200 truncate">{linuxCmd}</code>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyLinuxCmd}
                    aria-label={t.download.copyCmdAria}
                    className="min-h-[32px] px-2.5 rounded-md mcw-interactive text-xs font-mono text-slate-200 hover:text-white inline-flex items-center gap-1 shrink-0"
                  >
                    {copiedLinux ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-brand-emerald" aria-hidden="true" />
                        <span className="text-brand-emerald" aria-live="polite">
                          {t.download.copiedCmd}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">{t.download.copyCmd}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-surface-border">
                <a
                  href={rustRelease.linux.cdnUrl}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-brand-violet hover:bg-brand-violetHover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t.download.cdnBtn} ({rustRelease.linux.size})
                  </span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={rustRelease.linux.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] py-2 px-3 rounded-lg bg-surface-inset border border-surface-border hover:border-brand-violet text-xs font-mono text-slate-200 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{t.download.mirrorBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={rustRelease.sha256Url}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] py-2 px-3 rounded-lg bg-surface-inset border border-surface-border hover:border-brand-violet text-xs font-mono text-slate-200 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald shrink-0" aria-hidden="true" />
                    <span>{t.download.shaBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable release notes */}
          <div className="pt-3 border-t border-surface-border">
            <button
              type="button"
              aria-expanded={showNotes}
              aria-controls="rust-release-notes"
              onClick={() => setShowNotes((prev) => !prev)}
              className="min-h-[40px] flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-300 hover:text-white transition-colors rounded-lg pr-2"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showNotes ? 'rotate-180 text-brand-violetSoft' : ''}`}
                aria-hidden="true"
              />
              <span>
                {t.download.notesTitle} ({rustRelease.version})
              </span>
            </button>
            {showNotes && (
              <div
                id="rust-release-notes"
                className="mt-3 p-4 rounded-xl bg-surface-inset border border-surface-border text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line font-mono"
              >
                {rustRelease.notes}
              </div>
            )}
          </div>
        </div>

        {/* Secondary Section: Python Edition (Optional Legacy) */}
        <div id="python-legacy" className="scroll-mt-20 mcw-panel rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-slate-100">{t.download.pythonTitle}</h3>
                <span className="px-2 py-0.5 rounded bg-surface-elevated border border-surface-border text-slate-300 text-xs font-mono">
                  {t.download.pythonBadge}
                </span>
                <span className="text-xs font-mono text-slate-300">{pythonRelease.version}</span>
              </div>
              <p className="text-sm text-slate-300">{pythonDesc}</p>
            </div>

            <button
              type="button"
              aria-expanded={showPython}
              aria-controls="python-legacy-downloads"
              onClick={() => setShowPython((prev) => !prev)}
              className="min-h-[44px] px-4 py-2 rounded-lg mcw-interactive text-xs sm:text-sm font-medium text-slate-100 hover:text-white flex items-center justify-center gap-1.5 self-start shrink-0"
            >
              <span>{showPython ? t.download.pythonHide : t.download.pythonShow}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showPython ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {showPython && (
            <div
              id="python-legacy-downloads"
              className="space-y-4 pt-4 border-t border-surface-border"
            >
              <div className="p-3.5 rounded-xl bg-brand-emerald/10 border border-brand-emerald/35 text-xs sm:text-sm text-emerald-200 leading-relaxed">
                {t.download.pythonMigrationTip}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl bg-surface-inset border border-surface-border p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-100">
                      Windows x64 ({pythonRelease.windows.size})
                    </div>
                    <div className="text-xs font-mono text-slate-400 truncate mt-0.5">
                      {pythonRelease.windows.filename}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={pythonRelease.windows.cdnUrl}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg mcw-interactive text-xs font-semibold text-white inline-flex items-center"
                    >
                      CDN
                    </a>
                    <a
                      href={pythonRelease.windows.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-surface-panel border border-surface-border hover:border-brand-violet text-xs font-mono text-slate-200 hover:text-white inline-flex items-center transition-colors"
                    >
                      GitHub
                    </a>
                  </div>
                </div>

                <div className="rounded-xl bg-surface-inset border border-surface-border p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-100">
                      Linux x64 ({pythonRelease.linux.size})
                    </div>
                    <div className="text-xs font-mono text-slate-400 truncate mt-0.5">
                      {pythonRelease.linux.filename}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={pythonRelease.linux.cdnUrl}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg mcw-interactive text-xs font-semibold text-white inline-flex items-center"
                    >
                      CDN
                    </a>
                    <a
                      href={pythonRelease.linux.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-surface-panel border border-surface-border hover:border-brand-violet text-xs font-mono text-slate-200 hover:text-white inline-flex items-center transition-colors"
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
                  className="text-xs sm:text-sm font-mono text-slate-300 hover:text-white inline-flex items-center gap-1"
                >
                  <span>{t.download.hotfixLink}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
