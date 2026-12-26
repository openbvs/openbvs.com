import { veri } from './veri';

export type Rozet = { tur: string; url: string };
export type ProgramT = {
  id: string; ikon: string; ad: string; etiket: string; cumle: string;
  maddeler: readonly string[]; rozetler: readonly Rozet[]; yakinda: string | null;
};

/** İndirme sayfası (/get/<id>) olanlar: herkese açık ve en az bir bağlantısı bulunan programlar. */
export const paylasilir = (p: ProgramT) => p.rozetler.length > 0 && !p.yakinda;
export const programlar: ProgramT[] = [...veri.onecikan, ...veri.programlar];

/** Telefonda işe yarayan program: mağazada ya da web'de olan (yalnız bilgisayarda çalışanlara QR konmaz). */
export const telefonda = (p: ProgramT) => {
  const t = p.rozetler.map((r) => r.tur);
  return t.includes('apple') || t.includes('play') || (t.includes('web') && !t.includes('windows'));
};

/** Programın sitedeki kendi sayfası. */
export const sayfa = (id: string) => `/programs/${id}`;
/** Kart ya da liste satırındaki addan sayfaya: adı tutan program yoksa undefined. */
export const adSayfa = (ad: string) => { const p = programlar.find((x) => x.ad === ad); return p && sayfa(p.id); };
