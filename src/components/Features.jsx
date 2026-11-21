import React from 'react';
import { Layers, Package, Coffee, Network, RefreshCw, FolderSync } from 'lucide-react';

const ICON_MAP = {
  loaders: Layers,
  content: Package,
  java: Coffee,
  lan: Network,
  updater: RefreshCw,
  migration: FolderSync,
};

export default function Features({ t }) {
  return (
    <section id="features" className="py-16 border-b border-surface-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-violet-400 font-semibold">
            {t.features.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.features.title}
          </h2>
          <p className="text-sm text-slate-400">{t.features.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.features.items.map((item) => {
            const Icon = ICON_MAP[item.key] || Layers;
            return (
              <div key={item.key} className="mcw-panel rounded-2xl p-5 space-y-3">
                <div className="w-9 h-9 rounded-xl mcw-card flex items-center justify-center text-violet-400">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-white text-base">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
