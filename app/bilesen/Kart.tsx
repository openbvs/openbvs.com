import { veri } from '@/lib/veri';
import { adSayfa } from '@/lib/program';
import { Chip } from './Chip';

type K = (typeof veri.kanallar)[number]['kartlar'][number];

/** Kart altındaki küçük not: " · " ile ayrılmış parçalar; "GH:<depo>" GitHub bağlantısına döner. */
function Magaza({ m }: { m: string }) {
  const parcalar = m.split(' · ');
  return (
    <span className="store">
      {parcalar.map((p, i) => (
        <span key={p}>
          {i > 0 && ' · '}
          {p.startsWith('GH:') ? <a href={`https://github.com/openbvs/${p.slice(3)}`} target="_blank" rel="noopener noreferrer">Code on GitHub ↗</a> : p}
        </span>
      ))}
    </span>
  );
}

export function Kart({ k }: { k: K }) {
  let cls = (k.durum as string) === 'seed' ? 'card seed' : 'card';
  if (k.href.includes('github.com')) cls += ' gh';
  const dis = k.href.startsWith('http'), ic = adSayfa(k.ad), ad = ic ? <a className="prog-ad" href={ic}>{k.ad}</a> : k.ad;
  return (
    <div className={cls}>
      <div className="txt">
        {k.ikon ? (
          <div className="head">
            <img className="ic" src={`/apps/${k.ikon}-icon.webp`} alt="" width={56} height={56} />
            <div><span className="kicker">{k.kicker}</span><h3>{ad}</h3></div>
          </div>
        ) : (<><span className="kicker">{k.kicker}</span><h3>{ad}</h3></>)}
        <p>{k.metin}</p>
      </div>
      <div className="foot"><Chip durum={k.durum} />{ic && <a className="ayrinti" href={ic} aria-label={`More about ${k.ad}`}>Details</a>}{!(ic && k.href.startsWith('#')) && <a href={k.href} target={dis ? '_blank' : undefined} rel={dis ? 'noopener noreferrer' : undefined} aria-label={dis ? `${k.ad}: ${k.etiket.replace(' →', '')} (opens in a new tab)` : undefined}>{k.etiket}</a>}</div>
      {k.magaza && <Magaza m={k.magaza} />}
    </div>
  );
}
