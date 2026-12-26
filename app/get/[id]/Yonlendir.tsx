'use client';
import { useEffect } from 'react';
import type { Rozet } from '@/lib/program';

/** iPhone/iPad → App Store, Android → Google Play; mağazada yoksa web sürümü. Bilgisayarda hiçbir yere gitmez; arama botu da (Googlebot kendini Android gösterir) sayfada kalır ki sayfa dizine girsin. */
export default function Yonlendir({ rozetler }: { rozetler: readonly Rozet[] }) {
  useEffect(() => {
    const u = navigator.userAgent;
    if (/bot|crawl|spider/i.test(u)) return;
    const ios = /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1);
    const android = /Android/.test(u);
    if (!ios && !android) return;
    const al = (t: string) => rozetler.find((r) => r.tur === t)?.url;
    const hedef = al(ios ? 'apple' : 'play') ?? (al('windows') ? undefined : al('web'));
    if (hedef) location.replace(hedef);
  }, [rozetler]);
  return null;
}
