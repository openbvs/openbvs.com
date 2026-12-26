import type { Metadata } from 'next';
import Alt from '../../bilesen/Alt';
import Menu from '../../bilesen/Menu';
import { Paylas } from '../../bilesen/Paylas';
import { Rozetler } from '../../bilesen/Program';
import { detay } from '@/lib/detay';
import { paylasilir, programlar, sayfa, telefonda, type ProgramT } from '@/lib/program';

type S = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => programlar.map(({ id }) => ({ id }));
const bul = async (params: S['params']) => { const { id } = await params; return programlar.find((p) => p.id === id)!; };

export async function generateMetadata({ params }: S): Promise<Metadata> {
  const p = await bul(params), url = sayfa(p.id), resim = paylasilir(p) ? `/og/${p.id}.png` : '/og-image.png';
  return {
    title: `${p.ad}: what it does and how to get it — openbvs`, description: p.cumle, alternates: { canonical: url },
    openGraph: { title: p.ad, description: p.cumle, type: 'website', url, siteName: 'openbvs', locale: 'en_GB', images: [{ url: resim, width: 1200, height: 630, type: 'image/png', alt: `${p.ad}: ${p.cumle}` }] },
    twitter: { card: 'summary_large_image', title: p.ad, description: p.cumle, images: [resim] },
  };
}

const Dis = ({ url, children }: { url: string; children: React.ReactNode }) => <a href={url} target="_blank" rel="noopener noreferrer">{children}</a>;

/** Nasıl alınır: her bağlantı türü için tek tarif. */
function Al({ p, ios }: { p: ProgramT; ios?: string }) {
  if (!p.rozetler.length) return <p>{p.ad} is not public yet. It will appear on this page when it is ready.</p>;
  return (
    <dl className="pal">
      {p.rozetler.map(({ tur, url }) => {
        const kisa = url.replace(/^https:\/\//, '').replace(/\/$/, '');
        if (tur === 'web') return <div key={tur}><dt>In the browser</dt><dd>Nothing to install. Open <Dis url={url}>{kisa}</Dis>{p.yakinda ? ` (${p.yakinda.toLowerCase()})` : ''}.</dd></div>;
        if (tur === 'apple') return <div key={tur}><dt>iPhone</dt><dd>Open {p.ad} in the <Dis url={url}>App Store</Dis> and tap Get.{ios ? ` It needs iOS ${ios} or later.` : ''}</dd></div>;
        if (tur === 'play') return <div key={tur}><dt>Android</dt><dd>Open {p.ad} on <Dis url={url}>Google Play</Dis> and tap Install.</dd></div>;
        if (tur === 'chrome') return <div key={tur}><dt>Chrome</dt><dd>Open the <Dis url={url}>Chrome Web Store</Dis> on a computer and press Add to Chrome. Then click the puzzle icon in the toolbar and pin {p.ad}.</dd></div>;
        if (tur === 'windows') return <div key={tur}><dt>Computer</dt><dd>See the <Dis url={url}>download page</Dis> for the version you can install.</dd></div>;
        return <div key={tur}><dt>Code</dt><dd>Read or reuse the code on <Dis url={url}>GitHub</Dis>.</dd></div>;
      })}
    </dl>
  );
}

/** Programın tanıtım sayfası: nedir, neler yapar, nasıl kullanılır, nasıl alınır. Metin lib/detay.ts'te. */
export default async function Sayfa({ params }: S) {
  const p = await bul(params), d = detay[p.id], web = p.rozetler.find((r) => r.tur === 'web')?.url;
  return (
    <>
      <header className="night ust">
        <div className="wrap"><div className="top"><a className="brand" href="/"><img src="/openbvs-sea.svg" alt="" width={38} height={38} /><span><span className="o">open</span><b>bvs</b></span></a><Menu kok="/" /></div></div>
      </header>
      <main className="psayfa">
        <section className="band pbas"><div className="wrap">
          <a className="geri" href="/#apps">← All programs</a>
          <div className="pust">
            <img src={`/apps/${p.ikon}-icon.webp`} alt="" width={112} height={112} />
            <div>
              <span className="kicker">{p.etiket}</span>
              <h1>{p.ad}</h1>
              <p className="lede">{p.cumle}</p>
              {p.yakinda && <span className="yakinda">{p.yakinda}</span>}
              {web && <a className="btn pac" href={web} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.ad} in the browser (opens in a new tab)`}>{p.yakinda ? 'Go to the website' : /game/i.test(p.etiket) ? 'Play in browser' : 'Open in browser'}</a>}
              <Rozetler p={{ ...p, rozetler: p.rozetler.filter((r) => r.tur !== 'web') }} />
              {paylasilir(p) && <Paylas id={p.id} ad={p.ad} cumle={p.cumle} qr={telefonda(p)} />}
            </div>
          </div>
        </div></section>

        {d.ekran.length > 0 && (
          <section className="wrap pekran" aria-label="Screenshots">
            <ul className={d.yatay ? 'yatay' : ''} tabIndex={d.yatay ? undefined : 0}>
              {d.ekran.map(([f, alt], i) => <li key={f}><img src={`/shots/${f}.webp`} alt={alt} {...(d.yatay ? { width: 1200, height: 750 } : { width: 480, height: 1043 })} loading={i > 1 ? 'lazy' : undefined} /></li>)}
            </ul>
            {d.ekranNot && <p className="ekran-not">{d.ekranNot}</p>}
          </section>
        )}

        <div className="wrap pmetin">
          <section><h2>What it is</h2>{d.nedir.map((x) => <p key={x}>{x}</p>)}</section>
          <section><h2>What it does</h2><ul className="poz">{d.ozellik.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul></section>
          <section><h2>How to use it</h2><ol className="padim">{d.kullan.map((x) => <li key={x}>{x}</li>)}</ol></section>
          <section id="get"><h2>How to get it</h2><Al p={p} ios={d.ios} /></section>
          <section><h2>Good to know</h2><ul className="pbil">{d.bil.map((x) => <li key={x}>{x}</li>)}</ul></section>
        </div>

        <section className="band pdiger"><div className="wrap">
          <h2>More programs</h2>
          <ul>{programlar.filter((x) => x.id !== p.id).map((x) => <li key={x.id}><a href={sayfa(x.id)}><img src={`/apps/${x.ikon}-icon.webp`} alt="" width={40} height={40} /><span><b>{x.ad}</b>{x.etiket}</span></a></li>)}</ul>
        </div></section>
      </main>
      <Alt />
    </>
  );
}
