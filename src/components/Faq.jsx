import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Faq({ t }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="scroll-mt-20 py-16 border-b border-surface-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-brand-violetSoft font-semibold">
            {t.faq.tag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">{t.faq.subtitle}</p>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const btnId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={idx} className="mcw-panel rounded-2xl overflow-hidden">
                <button
                  type="button"
                  id={btnId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full min-h-[52px] p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-surface-elevated/50 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-300 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-brand-violetSoft' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="px-4 pb-4 sm:px-5 sm:pb-5 pt-3 border-t border-surface-border text-sm text-slate-200 leading-relaxed"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
