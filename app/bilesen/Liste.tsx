'use client';
import { useState } from 'react';
import { veri } from '@/lib/veri';
import { adSayfa } from '@/lib/program';
import { Chip } from './Chip';

const suzgecler = [['all', 'All'], ['live', 'Live'], ['build', 'Building'], ['seed', 'Seed']] as const;

export default function Liste() {
  const [f, setF] = useState<string>('all');
  const gorunen = veri.satirlar.filter((r) => f === 'all' || r.durum === f);
  return (
    <>
      <div className="tools" role="group" aria-label="Filter programs by status">
        {suzgecler.map(([k, ad]) => (
          <button key={k} className={f === k ? 'flt on' : 'flt'} aria-pressed={f === k} type="button" onClick={() => setF(k)}>{ad}</button>
        ))}
        <span className="count" id="count" aria-live="polite">{gorunen.length} {gorunen.length === 1 ? 'program' : 'programs'} shown</span>
      </div>
      <ul className="list" id="list">
        {veri.satirlar.map((r) => (
          <li key={r.no} data-s={r.durum} hidden={!(f === 'all' || r.durum === f)}>
            <span className="n">{r.no}</span><b>{adSayfa(r.ad) ? <a href={adSayfa(r.ad)}>{r.ad}</a> : r.ad}</b><span className="d">{r.metin}</span><Chip durum={r.durum} />
          </li>
        ))}
      </ul>
    </>
  );
}
