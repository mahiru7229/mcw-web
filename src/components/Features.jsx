import React from 'react';
import {
  Layers,
  Package,
  Zap,
  ShieldCheck,
  LayoutGrid,
  RefreshCw,
} from 'lucide-react';

const ICON_MAP = {
  loaders: Layers,
  content: Package,
  network: Zap,
  security: ShieldCheck,
  workspace: LayoutGrid,
  updater: RefreshCw,
};

export default function Features({ t }) {
  return (
    <section id="features" className="scroll-mt-20 py-16 border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-brand-violetSoft font-semibold">
            {t.features.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.features.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">{t.features.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.features.items.map((item) => {
            const Icon = ICON_MAP[item.key] || Layers;
            return (
              <article key={item.key} className="mcw-panel rounded-2xl p-5 sm:p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl mcw-card flex items-center justify-center text-brand-violetSoft">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-white text-base">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
