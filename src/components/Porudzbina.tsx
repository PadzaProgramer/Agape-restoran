import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Phone, MessageCircle, Trash2, ShoppingBag } from 'lucide-react';
import { CONTACT } from '../data/agapeData';
import { formatirajCenu, type Jelo } from '../data/jelovnik';

export interface StavkaPorudzbine {
  kljuc: string;
  jelo: Jelo;
  kolicina: number;
  napomena: string;
}

function oblikPorcija(n: number): string {
  const j = n % 10;
  const d = n % 100;
  if (j === 1 && d !== 11) return 'porcija';
  if (j >= 2 && j <= 4 && (d < 12 || d > 14)) return 'porcije';
  return 'porcija';
}

export function zbir(stavke: StavkaPorudzbine[]): number {
  return stavke.reduce((a, s) => a + s.jelo.cena * s.kolicina, 0);
}

function tekstPorudzbine(stavke: StavkaPorudzbine[]): string {
  const redovi = stavke.map((s) => {
    const osnova = `${s.kolicina}x ${s.jelo.naziv} (${formatirajCenu(s.jelo.cena * s.kolicina)})`;
    return s.napomena ? `${osnova} — ${s.napomena}` : osnova;
  });
  return [
    'Porudžbina sa sajta Restorana Agape:',
    '',
    ...redovi,
    '',
    `Ukupno: ${formatirajCenu(zbir(stavke))}`,
    '',
    'Ime i adresa: ',
  ].join('\n');
}

interface PorudzbinaProps {
  stavke: StavkaPorudzbine[];
  onZatvori: () => void;
  onUkloni: (kljuc: string) => void;
}

export function Porudzbina({ stavke, onZatvori, onUkloni }: PorudzbinaProps) {
  useEffect(() => {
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

  const viberHref = `viber://chat?number=%2B${CONTACT.phoneRestaurantViber}&draft=${encodeURIComponent(
    tekstPorudzbine(stavke),
  )}`;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F150F]/55 px-0 sm:px-5"
      onClick={onZatvori}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Vaša porudžbina"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-[560px] max-h-[92vh] flex flex-col bg-[#FDFBF7] rounded-t-[14px] sm:rounded-[10px] shadow-[0_8px_40px_rgba(31,21,15,0.3)] agape-fade"
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#E8DFD0]">
          <h2 className="font-serif text-[22px] font-semibold text-[#3D2B1F]">Vaša porudžbina</h2>
          <button
            type="button"
            onClick={onZatvori}
            aria-label="Zatvori"
            className="w-10 h-10 inline-flex items-center justify-center text-[#3D2B1F] hover:text-[#B88A3E] rounded-[4px] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-5 sm:px-7 divide-y divide-[#E8DFD0]">
          {stavke.map((s) => (
            <li key={s.kljuc} className="py-4 flex gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-[16px] font-semibold text-[#3D2B1F]">
                  <span className="tabular-nums">{s.kolicina}×</span> {s.jelo.naziv}
                </p>
                {s.napomena ? (
                  <p className="mt-1 text-[14px] text-[#6B5B4E] italic leading-relaxed">
                    {s.napomena}
                  </p>
                ) : null}
              </div>
              <div className="shrink-0 flex items-start gap-3">
                <span className="text-[16px] font-semibold text-[#3D2B1F] tabular-nums">
                  {formatirajCenu(s.jelo.cena * s.kolicina)}
                </span>
                <button
                  type="button"
                  onClick={() => onUkloni(s.kljuc)}
                  aria-label={`Ukloni ${s.jelo.naziv}`}
                  className="w-8 h-8 inline-flex items-center justify-center text-[#6B5B4E] hover:text-[#8C3A2B] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="px-5 sm:px-7 py-5 border-t border-[#E8DFD0]">
          <div className="flex items-baseline justify-between">
            <span className="text-[17px] font-semibold text-[#3D2B1F]">Ukupno</span>
            <span className="text-[21px] font-semibold text-[#3D2B1F] tabular-nums">
              {formatirajCenu(zbir(stavke))}
            </span>
          </div>

          <p className="mt-2.5 text-[14px] text-[#6B5B4E] leading-relaxed">
            Porudžbina se šalje Viberom ili telefonom — potvrđujemo je pozivom i tada dogovaramo
            dostavu ili preuzimanje. Plaćanje je kešom ili karticom pri preuzimanju.
          </p>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <a
              href={viberHref}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[50px] px-5 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>Pošalji na Viber</span>
            </a>
            <a
              href={CONTACT.phoneRestaurantHref}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[50px] px-5 text-[16px] font-medium text-[#3D2B1F] border border-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFBF7] rounded-[4px] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              <span>Pozovi {CONTACT.phoneRestaurant}</span>
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

interface TrakaPorudzbineProps {
  stavke: StavkaPorudzbine[];
  onOtvori: () => void;
}

export function TrakaPorudzbine({ stavke, onOtvori }: TrakaPorudzbineProps) {
  if (stavke.length === 0) return null;
  const komada = stavke.reduce((a, s) => a + s.kolicina, 0);

  return createPortal(
    <div
      className="fixed inset-x-0 z-40 px-3 bottom-[72px] lg:bottom-5"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <button
        type="button"
        onClick={onOtvori}
        className="mx-auto w-full max-w-[560px] flex items-center justify-between gap-4 min-h-[54px] px-5 text-[16px] font-semibold text-[#FDFBF7] bg-[#3D2B1F] hover:bg-[#2E2017] rounded-[6px] shadow-[0_4px_18px_rgba(31,21,15,0.28)] transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2.5">
          <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
          <span className="tabular-nums">
            {komada} {oblikPorcija(komada)}
          </span>
        </span>
        <span className="tabular-nums">{formatirajCenu(zbir(stavke))}</span>
      </button>
    </div>,
    document.body,
  );
}
