'use client';
import { useEffect, useRef } from 'react';

/** Alt bilgi imzası: "BVS Doctors London" satırını "open" kelimesinin genişliğine oturtur. */
export default function Imza() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = ref.current; if (!s) return;
    const fit = () => {
      const o = s.querySelector('.so') as HTMLElement, c = s.querySelector('.sc') as HTMLElement;
      const x = document.createElement('canvas').getContext('2d'); if (!x) return;
      const cs = getComputedStyle(c); x.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
      const w1 = x.measureText('BVS Doctors').width / 100, sp = x.measureText(' ').width / 100;
      c.style.fontSize = `${o.getBoundingClientRect().width / (w1 + sp)}px`;
    };
    (document.fonts?.ready ?? Promise.resolve()).then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div className="sig" role="img" aria-label="openbvs, BVS Doctors London" ref={ref}>
      <span className="so">open</span><b className="sb">bvs</b><span className="sr"></span><span className="sc">BVS Doctors London</span>
    </div>
  );
}
