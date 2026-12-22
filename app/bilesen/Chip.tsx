const ad = { live: 'live', build: 'building', seed: 'seed' } as const;
export function Chip({ durum }: { durum: string }) {
  const d = (durum in ad ? durum : 'live') as keyof typeof ad;
  return <span className={`chip ${d}`}><i></i>{ad[d]}</span>;
}
