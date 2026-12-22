import { veri } from '@/lib/veri';
export function Logo({ tur, className }: { tur: keyof typeof veri.svg; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={veri.svg[tur]} /></svg>;
}
