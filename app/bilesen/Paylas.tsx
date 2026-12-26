'use client';
import { useEffect, useRef, useState } from 'react';

/** Kartın altındaki iki düğme: QR (tıkla açılır, tıkla kapanır) ve Paylaş (telefonda paylaşım menüsü, yoksa bağlantıyı kopyalar). */
export function Paylas({ id, ad, cumle, qr }: { id: string; ad: string; cumle: string; qr: boolean }) {
  const [acik, setAcik] = useState(false);
  const [not, setNot] = useState('');
  const kutu = useRef<HTMLDialogElement>(null);
  const adres = `https://openbvs.com/get/${id}`;

  useEffect(() => { if (acik) kutu.current?.showModal(); }, [acik]);
  useEffect(() => { if (!not) return; const z = setTimeout(() => setNot(''), 4000); return () => clearTimeout(z); }, [not]);

  async function paylas() {
    if (navigator.share) {
      try { await navigator.share({ title: ad, text: `${ad}: ${cumle}`, url: adres }); return; }
      catch (e) { if ((e as Error).name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(adres); setNot('Link copied'); } catch { setNot(adres.replace('https://', '')); }
  }

  return (
    <div className="paylas">
      {qr && (
        <button type="button" onClick={() => setAcik(true)} aria-haspopup="dialog" aria-label={`${ad}: show QR code`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5z" /></svg>QR code
        </button>
      )}
      <button type="button" onClick={paylas} aria-label={`Share ${ad}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12v7.5h14V12" /></svg>Share
      </button>
      <span className="paylas-not" role="status">{not}</span>
      {acik && (
        <dialog ref={kutu} className="qr-kutu" aria-label={`QR code for ${ad}`} onClick={() => kutu.current?.close()} onClose={() => setAcik(false)}>
          <div className="qr-ic">
            <h3>{ad}</h3>
            <img src={`/qr/${id}.svg`} alt={`QR code: ${adres}`} width={260} height={260} />
            <p>Scan with your phone camera to get it on your phone.</p>
            <button type="button" className="btn">Close</button>
          </div>
        </dialog>
      )}
    </div>
  );
}
