import React from 'react';

export default function Performance({ t }) {
  return (
    <section id="compare" className="py-16 border-b border-surface-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-brand-emerald font-semibold">
            {t.compare.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.compare.title}
          </h2>
          <p className="text-sm text-slate-400">{t.compare.subtitle}</p>
        </div>

        <div className="mcw-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-surface-border bg-black text-slate-400 font-mono text-[11px] uppercase">
                  <th className="py-3.5 px-5 font-semibold">{t.compare.colMetric}</th>
                  <th className="py-3.5 px-5 font-semibold text-violet-300">{t.compare.colRust}</th>
                  <th className="py-3.5 px-5 font-semibold text-slate-400">{t.compare.colPython}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {t.compare.rows.map(([metric, rustVal, pyVal], i) => (
                  <tr key={i} className="hover:bg-surface-elevated/40 transition-colors">
                    <td className="py-3.5 px-5 text-slate-200 font-medium">{metric}</td>
                    <td className="py-3.5 px-5 text-brand-emerald font-mono font-semibold">{rustVal}</td>
                    <td className="py-3.5 px-5 text-slate-400 font-mono">{pyVal}</td>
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
