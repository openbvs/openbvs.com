'use client';
import { useEffect, useState } from 'react';

const baglantilar = [
  ['#new', 'New'], ['#apps', 'Programs'], ['#featured', 'Get the apps'], ['#programs', 'All'], ['#log', 'Log'],
  ['#about', 'About'], ['#ai', 'AI tools'], ['#story', 'Our story'], ['https://github.com/openbvs', 'GitHub'],
] as const;

/** kok: ana sayfa dışındaki sayfalarda '/' verilir, bağlantılar ana sayfanın bölümüne gider. */
export default function Menu({ kok = '' }: { kok?: string }) {
  const [acik, setAcik] = useState(false);
  useEffect(() => {
    const tus = (e: KeyboardEvent) => { if (e.key === 'Escape') setAcik(false); };
    const boyut = () => { if (window.innerWidth > 860) setAcik(false); };
    document.addEventListener('keydown', tus); window.addEventListener('resize', boyut);
    return () => { document.removeEventListener('keydown', tus); window.removeEventListener('resize', boyut); };
  }, []);
  return (
    <>
      <a className="hizli" href="https://app.openbvs.com/bvs-pass/" target="_blank" rel="noopener noreferrer" aria-label="BVS Pass: make a password (opens in a new tab)"><img src="/apps/pass-icon.webp" alt="" width={24} height={24} />BVS Pass</a>
      <button className="menu-btn" id="menu-btn" type="button" aria-expanded={acik} aria-controls="nav" aria-label="Menu" onClick={() => setAcik(!acik)}>
        <svg className="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        <svg className="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <nav className={acik ? 'nav open' : 'nav'} id="nav" aria-label="Sections">
        {baglantilar.map(([h, ad]) => (
          <a key={h} href={h.startsWith('#') ? kok + h : h} target={h.startsWith('http') ? '_blank' : undefined} rel={h.startsWith('http') ? 'noopener noreferrer' : undefined} onClick={() => setAcik(false)}>{ad}</a>
        ))}
      </nav>
    </>
  );
}
