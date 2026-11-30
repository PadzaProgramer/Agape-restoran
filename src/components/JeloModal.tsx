import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Minus, Plus } from 'lucide-react';
import { formatirajCenu, type Jelo } from '../data/jelovnik';
import { ResilientImage } from './ResilientImage';

interface JeloModalProps {
  jelo: Jelo;
  onZatvori: () => void;
  onDodaj: (kolicina: number, napomena: string) => void;
}

export function JeloModal({ jelo, onZatvori, onDodaj }: JeloModalProps) {
  const [kolicina, setKolicina] = useState(1);
  const [napomena, setNapomena] = useState('');
  const zatvoriRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    zatvoriRef.current?.focus();
    const naTaster = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onZatvori();
    };
    document.addEventListener('keydown', naTaster);
    const prethodni = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', naTaster);
      document.body.style.overflow = prethodni;
    };
  }, [onZatvori]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F150F]/55 px-0 sm:px-5"
      onClick={onZatvori}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={jelo.naziv}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-[520px] max-h-[92vh] overflow-y-auto bg-[#FDFBF7] rounded-t-[14px] sm:rounded-[10px] shadow-[0_8px_40px_rgba(31,21,15,0.3)] agape-fade"
      >
        <div className="relative">
          {jelo.slika ? (
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE6D6]">
              <ResilientImage src={jelo.slika} alt={jelo.naziv} />
            </div>
          ) : null}
          <button
            ref={zatvoriRef}
            type="button"
            onClick={onZatvori}
            aria-label="Zatvori"
            className="absolute top-3 right-3 w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#FDFBF7]/92 text-[#3D2B1F] hover:bg-[#FDFBF7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-[24px] sm:text-[28px] font-semibold text-[#3D2B1F] leading-snug">
              {jelo.naziv}
            </h2>
            <span className="shrink-0 text-[19px] font-semibold text-[#3D2B1F] tabular-nums">
              {formatirajCenu(jelo.cena)}
            </span>
          </div>

          {jelo.opis ? (
            <p className="mt-2 text-[16px] text-[#6B5B4E] leading-relaxed">{jelo.opis}</p>
          ) : null}

          {jelo.posno ? (
            <span className="inline-block mt-3 px-2.5 py-1 text-[12px] font-medium tracking-wide uppercase text-[#4A5D45] bg-[#4A5D45]/10 rounded-[3px]">
              Posno
            </span>
          ) : null}

          <div className="mt-6">
            <label
              htmlFor="napomena-jelo"
              className="block text-[15px] font-semibold text-[#3D2B1F]"
            >
              Način pripreme
            </label>
            <p className="mt-1 text-[14px] text-[#6B5B4E]">
              Napišite kako želite da vam spremimo — kuvar to dobija uz porudžbinu.
            </p>
            <textarea
              id="napomena-jelo"
              value={napomena}
              onChange={(e) => setNapomena(e.target.value)}
              rows={3}
              maxLength={300}
              placeholder="Npr. bez luka, dobro pečeno, prilog pirinač umesto pomfrita, sos sa strane…"
              className="mt-2.5 w-full px-3.5 py-2.5 text-[16px] text-[#3D2B1F] bg-white border border-[#E8DFD0] rounded-[4px] placeholder:text-[#6B5B4E]/60 focus:outline-none focus:border-[#B88A3E] resize-y"
            />
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center border border-[#D9CDB8] rounded-[4px]">
              <button
                type="button"
                onClick={() => setKolicina((k) => Math.max(1, k - 1))}
                aria-label="Smanji količinu"
                disabled={kolicina <= 1}
                className="w-11 h-11 inline-flex items-center justify-center text-[#3D2B1F] disabled:text-[#C4B8A6] hover:bg-[#3D2B1F]/5 rounded-l-[4px] transition-colors cursor-pointer disabled:cursor-default"
              >
                <Minus className="w-4 h-4" strokeWidth={1.8} />
              </button>
              <span
                aria-live="polite"
                className="w-11 text-center text-[17px] font-semibold text-[#3D2B1F] tabular-nums"
              >
                {kolicina}
              </span>
              <button
                type="button"
                onClick={() => setKolicina((k) => Math.min(20, k + 1))}
                aria-label="Povećaj količinu"
                className="w-11 h-11 inline-flex items-center justify-center text-[#3D2B1F] hover:bg-[#3D2B1F]/5 rounded-r-[4px] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onDodaj(kolicina, napomena.trim())}
              className="flex-1 min-h-[50px] px-5 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors cursor-pointer tabular-nums"
            >
              Dodaj — {formatirajCenu(jelo.cena * kolicina)}
            </button>
          </div>
        </div>
      </div>
    </div>
  , document.body);
}
