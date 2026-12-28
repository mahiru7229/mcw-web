import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DownloadSection from './components/DownloadSection';
import Features from './components/Features';
import Performance from './components/Performance';
import Faq from './components/Faq';
import BottomCta from './components/BottomCta';
import Footer from './components/Footer';
import { I18N } from './data/releaseData';
import { useReleaseData } from './data/useReleaseData';

export default function App() {
  const [lang, setLang] = useState('vi');
  const t = I18N[lang] || I18N.vi;
  const {
    rustRelease,
    rustStable,
    rustPre,
    rustChannel,
    setRustChannel,
    pythonRelease,
    loading,
  } = useReleaseData();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${t.meta.title} ${rustRelease.version}`;
  }, [lang, rustRelease.version, t.meta.title]);

  return (
    <div className="min-h-screen bg-surface-canvas text-slate-100 flex flex-col font-sans selection:bg-brand-violet/35 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-brand-violet focus:text-white focus:font-semibold focus:text-sm focus:shadow-lg"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        rustRelease={rustRelease}
        rustChannel={rustChannel}
      />

      <main id="main-content" className="flex-grow">
        <Hero
          t={t}
          rustRelease={rustRelease}
          rustChannel={rustChannel}
          loading={loading}
        />
        <DownloadSection
          t={t}
          rustRelease={rustRelease}
          rustStable={rustStable}
          rustPre={rustPre}
          rustChannel={rustChannel}
          setRustChannel={setRustChannel}
          pythonRelease={pythonRelease}
        />
        <Features t={t} />
        <Performance
          t={t}
          rustRelease={rustRelease}
          pythonRelease={pythonRelease}
        />
        <Faq t={t} />
        <BottomCta t={t} rustRelease={rustRelease} />
      </main>

      <Footer t={t} rustRelease={rustRelease} />
    </div>
  );
}
