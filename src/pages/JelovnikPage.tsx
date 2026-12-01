import { useCallback, useMemo, useState } from 'react';
import { Search, Phone, X, ChevronDown } from 'lucide-react';
import { CONTACT, asset, toHref, type RoutePath } from '../data/agapeData';
import { JELOVNIK, JELOVNIK_KATEGORIJE, formatirajCenu, type Jelo } from '../data/jelovnik';
import { ResilientImage } from '../components/ResilientImage';
import { JeloModal } from '../components/JeloModal';
import { ZnakPozadina } from '../components/ZnakPozadina';
import {
  Porudzbina,
  TrakaPorudzbine,
  type StavkaPorudzbine,
} from '../components/Porudzbina';

interface JelovnikPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

function normalizuj(tekst: string): string {
  return tekst
    .toLowerCase()
    .replace(/š/g, 's')
    .replace(/đ/g, 'dj')
    .replace(/č|ć/g, 'c')
    .replace(/ž/g, 'z');
}

function JeloKartica({ jelo, onOtvori }: { jelo: Jelo; onOtvori: () => void }) {
  return (
    <li className="border-b border-[#E5DBC9] last:border-b-0">
      <button
        type="button"
        onClick={onOtvori}
        aria-label={`Otvori ${jelo.naziv} i dodaj napomenu o pripremi`}
        className="w-full flex gap-4 py-4 text-left rounded-[4px] hover:bg-[#3D2B1F]/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A3E] transition-colors cursor-pointer">
      {jelo.slika ? (
        <div className="shrink-0 w-[72px] h-[72px] sm:w-[96px] sm:h-[96px] rounded-[6px] overflow-hidden bg-[#EFE6D6]">
          <ResilientImage
            src={asset(jelo.slika)}
            alt={jelo.slikaPolje === undefined ? jelo.naziv : `${jelo.naziv} — ilustrativni prikaz`}
            className={jelo.slikaPolje === undefined ? 'w-full h-full object-cover' : undefined}
            style={jelo.slikaPolje === undefined ? undefined : {
              width: '300%',
              height: '300%',
              maxWidth: 'none',
              objectFit: 'fill',
              transform: `translate(-${(jelo.slikaPolje % 3) * 100 / 3}%, -${Math.floor(jelo.slikaPolje / 3) * 100 / 3}%)`,
            }}
          />
        </div>
      ) : null}

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-[18px] sm:text-[20px] font-semibold text-[#3D2B1F] leading-snug">
            {jelo.naziv}
          </h3>
          <span className="shrink-0 text-[16px] sm:text-[17px] font-semibold text-[#3D2B1F] tabular-nums">
            {formatirajCenu(jelo.cena)}
          </span>
        </div>

        {jelo.opis ? (
          <p className="mt-1.5 text-[15px] text-[#6B5B4E] leading-relaxed">{jelo.opis}</p>
        ) : null}

        {jelo.posno ? (
          <span className="inline-block mt-2.5 px-2.5 py-1 text-[12px] font-medium tracking-wide uppercase text-[#4A5D45] bg-[#4A5D45]/10 rounded-[3px]">
            Posno
          </span>
        ) : null}
      </div>
      </button>
    </li>
  );
}

export function JelovnikPage({ onNavigate }: JelovnikPageProps) {
  const [kategorija, setKategorija] = useState<string>('Sve');
  const [pretraga, setPretraga] = useState('');
  const [samoPosno, setSamoPosno] = useState(false);
  const [otvorenoJelo, setOtvorenoJelo] = useState<Jelo | null>(null);
  const [stavke, setStavke] = useState<StavkaPorudzbine[]>([]);
  const [porudzbinaOtvorena, setPorudzbinaOtvorena] = useState(false);
  const [otvoreneKategorije, setOtvoreneKategorije] = useState<string[]>([]);

  const prebaciKategoriju = useCallback((kat: string) => {
    setOtvoreneKategorije((prethodne) =>
      prethodne.includes(kat) ? prethodne.filter((k) => k !== kat) : [...prethodne, kat],
    );
  }, []);

  const dodajUPorudzbinu = useCallback(
    (jelo: Jelo, kolicina: number, napomena: string) => {
      setStavke((prethodne) => [
        ...prethodne,
        { kljuc: `${jelo.id}-${Date.now()}`, jelo, kolicina, napomena },
      ]);
      setOtvorenoJelo(null);
    },
    [],
  );

  const ukloniIzPorudzbine = useCallback((kljuc: string) => {
    setStavke((prethodne) => {
      const ostale = prethodne.filter((s) => s.kljuc !== kljuc);
      if (ostale.length === 0) setPorudzbinaOtvorena(false);
      return ostale;
    });
  }, []);

  const filtrirana = useMemo(() => {
    const q = normalizuj(pretraga.trim());
    return JELOVNIK.filter((j) => {
      if (kategorija !== 'Sve' && j.kategorija !== kategorija) return false;
      if (samoPosno && !j.posno) return false;
      if (!q) return true;
      return normalizuj(j.naziv + ' ' + j.opis).includes(q);
    });
  }, [kategorija, pretraga, samoPosno]);

  const poKategorijama = useMemo(() => {
    const mapa = new Map<string, Jelo[]>();
    for (const j of filtrirana) {
      const lista = mapa.get(j.kategorija);
      if (lista) lista.push(j);
      else mapa.set(j.kategorija, [j]);
    }
    return [...mapa.entries()];
  }, [filtrirana]);

  const tabovi = ['Sve', ...JELOVNIK_KATEGORIJE];

  // Kategorije se sklapaju samo u pregledu 'Sve' bez pretrage — tada gost prvo
  // vidi ceo spisak kategorija, pa otvori onu koja mu treba.
  const sklapanjeAktivno = kategorija === 'Sve' && !pretraga.trim() && !samoPosno;

  return (
    <div className="agape-fade">
      <section className="pt-9 pb-7 lg:pt-20 lg:pb-12 border-b border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[14px] tracking-[0.12em] uppercase text-[#B88A3E]">
            Kosmajska 21 · Mladenovac
          </p>
          <h1 className="mt-2 font-serif text-[30px] sm:text-[44px] leading-[1.14] font-semibold text-[#3D2B1F] max-w-3xl">
            Jelovnik restorana Agape
          </h1>
          <p className="mt-3 text-[16px] sm:text-[17px] text-[#6B5B4E] max-w-2xl leading-relaxed">
            Kuvana jela, roštilj, jela po porudžbini i posna ponuda.
            <span className="hidden sm:inline">
              {' '}
              Za proslave i ketering sastavljamo trpezu po dogovoru — pozovite nas i recite šta
              planirate.
            </span>
          </p>

          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <a
              href={CONTACT.phoneRestaurantHref}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              <span>Poruči na {CONTACT.phoneRestaurant}</span>
            </a>
            <a
              href={toHref('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'upit');
              }}
              className="inline-flex items-center justify-center min-h-[50px] px-6 text-[16px] font-medium text-[#3D2B1F] border border-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFBF7] rounded-[4px] transition-colors"
            >
              Trpeza za proslavu
            </a>
          </div>
        </div>
      </section>

      <div className="sticky top-16 lg:top-[74px] z-30 bg-[#F7F1E6] border-b border-[#E5DBC9] shadow-[0_2px_8px_rgba(61,43,31,0.06)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-3.5">
          <div className="flex gap-2.5 overflow-x-auto md:overflow-visible md:flex-wrap pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabovi.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setKategorija(t)}
                aria-pressed={kategorija === t}
                className={`shrink-0 min-h-[38px] px-4 text-[14px] font-medium rounded-full border transition-colors cursor-pointer ${
                  kategorija === t
                    ? 'bg-[#3D2B1F] text-[#FDFBF7] border-[#3D2B1F]'
                    : 'bg-transparent text-[#6B5B4E] border-[#D9CDB8] hover:border-[#B88A3E] hover:text-[#3D2B1F]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B5B4E]"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={pretraga}
                onChange={(e) => setPretraga(e.target.value)}
                placeholder="Pretražite jelo (npr. ćevapi, pasulj, palačinke)"
                aria-label="Pretraga jelovnika"
                className="w-full min-h-[46px] pl-10 pr-10 text-[16px] text-[#3D2B1F] bg-[#FDFBF7] border border-[#E8DFD0] rounded-[4px] placeholder:text-[#6B5B4E]/65 focus:outline-none focus:border-[#B88A3E] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
              />
              {pretraga ? (
                <button
                  type="button"
                  onClick={() => setPretraga('')}
                  aria-label="Obriši pretragu"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#6B5B4E] hover:text-[#3D2B1F] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => setSamoPosno((v) => !v)}
              aria-pressed={samoPosno}
              className={`shrink-0 min-h-[46px] px-5 text-[15px] font-medium rounded-[4px] border transition-colors cursor-pointer ${
                samoPosno
                  ? 'bg-[#4A5D45] text-[#FDFBF7] border-[#4A5D45]'
                  : 'bg-transparent text-[#6B5B4E] border-[#D9CDB8] hover:border-[#4A5D45] hover:text-[#3D2B1F]'
              }`}
            >
              Samo posno
            </button>
          </div>
        </div>
      </div>

      <section className="py-8 lg:py-14">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8">
          {sklapanjeAktivno && filtrirana.length > 0 ? (
            <p className="mb-5 text-[14px] text-[#6B5B4E] leading-relaxed">
              Dodirnite kategoriju da je otvorite, pa jelo — uz svako možete dodati napomenu o
              pripremi i sastaviti porudžbinu.
            </p>
          ) : null}

          {filtrirana.length === 0 ? (
            <div className="relative overflow-hidden py-16 text-center">
              <ZnakPozadina polozaj="sredina" velicina="w-[260px] sm:w-[320px]" />
              <p className="relative z-10 font-serif text-[22px] text-[#3D2B1F]">
                Nema jela za ovu pretragu
              </p>
              <p className="relative z-10 mt-2.5 text-[16px] text-[#6B5B4E]">
                Probajte drugi pojam ili nas pozovite — spremamo i van jelovnika.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPretraga('');
                  setKategorija('Sve');
                  setSamoPosno(false);
                }}
                className="relative z-10 mt-5 min-h-[46px] px-5 text-[15px] font-medium text-[#3D2B1F] border border-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFBF7] rounded-[4px] transition-colors cursor-pointer"
              >
                Prikaži ceo jelovnik
              </button>
            </div>
          ) : (
            poKategorijama.map(([kat, jela]) => {
              const otvorena = !sklapanjeAktivno || otvoreneKategorije.includes(kat);
              return (
                <div key={kat} className={sklapanjeAktivno ? 'mb-2 last:mb-0' : 'mb-12 last:mb-0'}>
                  {sklapanjeAktivno ? (
                    <button
                      type="button"
                      onClick={() => prebaciKategoriju(kat)}
                      aria-expanded={otvorena}
                      aria-controls={`kat-${kat}`}
                      className="w-full flex items-center justify-between gap-4 py-3 sm:py-4 border-b-2 border-[#B88A3E] text-left cursor-pointer group"
                    >
                      <span className="font-serif text-[20px] sm:text-[26px] font-semibold text-[#3D2B1F] group-hover:text-[#B88A3E] transition-colors">
                        {kat}
                      </span>
                      <span className="shrink-0 inline-flex items-center gap-3">
                        <span className="text-[14px] text-[#6B5B4E] tabular-nums">{jela.length}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#6B5B4E] transition-transform duration-200 ${
                            otvorena ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.6}
                        />
                      </span>
                    </button>
                  ) : (
                    <h2 className="font-serif text-[26px] sm:text-[30px] font-semibold text-[#3D2B1F] pb-3 border-b-2 border-[#B88A3E]">
                      {kat}
                    </h2>
                  )}

                  {otvorena ? (
                    <ul id={`kat-${kat}`} className="mt-1">
                      {jela.map((j) => (
                        <JeloKartica key={j.id} jelo={j} onOtvori={() => setOtvorenoJelo(j)} />
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })
          )}

          <p className="mt-12 pt-6 border-t border-[#E5DBC9] text-[14px] text-[#6B5B4E] leading-relaxed">
            Slike jela su ilustrativne, osim originalnih fotografija restorana. Cene su izražene u dinarima. Za informacije o alergenima pitajte osoblje pre
            poručivanja. Za proslave i ketering trpeza se dogovara posebno.
          </p>
        </div>
      </section>

      <TrakaPorudzbine stavke={stavke} onOtvori={() => setPorudzbinaOtvorena(true)} />

      {otvorenoJelo ? (
        <JeloModal
          jelo={otvorenoJelo}
          onZatvori={() => setOtvorenoJelo(null)}
          onDodaj={(kolicina, napomena) => dodajUPorudzbinu(otvorenoJelo, kolicina, napomena)}
        />
      ) : null}

      {porudzbinaOtvorena && stavke.length > 0 ? (
        <Porudzbina
          stavke={stavke}
          onZatvori={() => setPorudzbinaOtvorena(false)}
          onUkloni={ukloniIzPorudzbine}
        />
      ) : null}
    </div>
  );
}
