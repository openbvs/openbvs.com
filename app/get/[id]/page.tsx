import type { Metadata } from 'next';
import { Program } from '../../bilesen/Program';
import { paylasilir, programlar } from '@/lib/program';
import Yonlendir from './Yonlendir';

type S = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => programlar.filter(paylasilir).map(({ id }) => ({ id }));
const bul = async (params: S['params']) => { const { id } = await params; return programlar.find((p) => p.id === id)!; };

export async function generateMetadata({ params }: S): Promise<Metadata> {
  const p = await bul(params);
  const url = `/get/${p.id}`;
  const gorsel = [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'openbvs: a turquoise seahorse mark' }];
  return {
    title: `${p.ad} — openbvs`, description: p.cumle, alternates: { canonical: url },
    openGraph: { title: p.ad, description: p.cumle, type: 'website', url, siteName: 'openbvs', locale: 'en_GB', images: gorsel },
    twitter: { card: 'summary_large_image', title: p.ad, description: p.cumle, images: ['/og-image.png'] },
  };
}

/** Paylaşılan ve QR ile açılan sayfa: telefonda doğru mağazaya gider, bilgisayarda programı gösterir. */
export default async function Al({ params }: S) {
  const p = await bul(params);
  return (
    <>
      <header className="night">
        <div className="wrap"><div className="top"><a className="brand" href="/"><img src="/openbvs-sea.svg" alt="" width={38} height={38} /><span><span className="o">open</span><b>bvs</b></span></a><a className="hizli" href="/">All programs</a></div></div>
      </header>
      <main className="section band al"><div className="wrap"><Program p={p} /></div></main>
      <Yonlendir rozetler={p.rozetler} />
    </>
  );
}
