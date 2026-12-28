import React from 'react';
import { formatApproxCeilMb, parseSizeMb } from '../data/useReleaseData';

export default function Performance({ t, rustRelease, pythonRelease }) {
  const rustWinMb = parseSizeMb(rustRelease.windows.sizeBytes || rustRelease.windows.size);
  const pyWinMb = parseSizeMb(pythonRelease.windows.sizeBytes || pythonRelease.windows.size);
  const rustWinApprox = formatApproxCeilMb(rustRelease.windows.sizeBytes || rustRelease.windows.size);
  const pyWinApprox = formatApproxCeilMb(pythonRelease.windows.sizeBytes || pythonRelease.windows.size);
  const sizeRatio = rustWinMb > 0 && pyWinMb > 0 ? Math.max(1, Math.round(pyWinMb / rustWinMb)) : 1;
  const rustSizePct =
    rustWinMb > 0 && pyWinMb > 0 ? Math.min(100, Math.max(4, Math.round((rustWinMb / pyWinMb) * 100))) : 15;

  const resolvedBars = t.compare.bars.map((bar) => {
    if (bar.key !== 'size') return bar;
    return {
      ...bar,
      badge: t.compare.sizeBadgeTemplate.replace('{ratio}', String(sizeRatio)),
      rustValue: `~${rustWinApprox} MB`,
      rustPct: rustSizePct,
      pyValue: `~${pyWinApprox} MB`,
      pyPct: 100,
    };
  });

  const resolvedRows = [
    t.compare.rows[0],
    [
      t.compare.sizeRowLabel,
      `${rustRelease.windows.size} / ${rustRelease.linux.size}`,
      `${pythonRelease.windows.size} / ${pythonRelease.linux.size}`,
    ],
    ...t.compare.rows.slice(1),
  ];

  const colRustHeader = t.compare.colRust.replace('{version}', rustRelease.version);

  return (
    <section id="compare" className="scroll-mt-20 py-16 border-b border-surface-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-brand-emerald font-semibold">
            {t.compare.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.compare.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">{t.compare.subtitle}</p>
        </div>

        {/* Visual Metric Comparison Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resolvedBars.map((bar) => (
            <div key={bar.key} className="mcw-panel rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-white">{bar.title}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-emerald/15 border border-brand-emerald/35 text-brand-emerald font-mono text-xs font-semibold shrink-0">
                  {bar.badge}
                </span>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-200">{bar.rustLabel}</span>
                    <span className="text-brand-emerald font-semibold">{bar.rustValue}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-surface-inset border border-surface-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-emerald"
                      style={{ width: `${bar.rustPct}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300">{bar.pyLabel}</span>
                    <span className="text-slate-300">{bar.pyValue}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-surface-inset border border-surface-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-500"
                      style={{ width: `${bar.pyPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Comparison Table */}
        <div className="mcw-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-surface-border bg-surface-inset text-slate-300 font-mono text-xs uppercase">
                  <th scope="col" className="py-3.5 px-5 font-semibold">
                    {t.compare.colMetric}
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-semibold text-brand-violetSoft">
                    {colRustHeader}
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-semibold text-slate-300">
                    {t.compare.colPython}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {resolvedRows.map(([metric, rustVal, pyVal], i) => (
                  <tr key={i} className="hover:bg-surface-elevated/40 transition-colors">
                    <td className="py-3.5 px-5 text-slate-100 font-medium">{metric}</td>
                    <td className="py-3.5 px-5 text-brand-emerald font-mono font-semibold text-xs sm:text-sm">
                      {rustVal}
                    </td>
                    <td className="py-3.5 px-5 text-slate-300 font-mono text-xs sm:text-sm">
                      {pyVal}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
