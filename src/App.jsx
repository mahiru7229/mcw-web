import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DownloadSection from './components/DownloadSection';
import Features from './components/Features';
import Performance from './components/Performance';
import Faq from './components/Faq';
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

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col font-sans selection:bg-violet-600/35 selection:text-white">
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        rustRelease={rustRelease}
        rustChannel={rustChannel}
      />

      <main className="flex-grow">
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
          loading={loading}
        />
        <Features t={t} />
        <Performance t={t} />
        <Faq t={t} />
      </main>

      <Footer t={t} rustRelease={rustRelease} />
    </div>
  );
}
