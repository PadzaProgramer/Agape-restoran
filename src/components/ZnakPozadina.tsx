import { asset } from '../data/agapeData';

type Polozaj = 'desno-dole' | 'desno-gore' | 'sredina';

interface ZnakPozadinaProps {
  /** Gde u sekciji znak stoji — bira se prema tome gde je prazno. */
  polozaj?: Polozaj;
  /** Tailwind klase za veličinu; podrazumevano raste sa širinom prikaza. */
  velicina?: string;
  /** Na mobilnom je prostora malo, pa se znak tamo po potrebi sakriva. */
  samoDesktop?: boolean;
}

const POLOZAJI: Record<Polozaj, string> = {
  'desno-dole': 'right-[-6%] bottom-[-8%]',
  'desno-gore': 'right-[-5%] top-[-10%]',
  sredina: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
};

/**
 * Kuvarska kapa iz znaka Agape, kao vrlo bled pečat u praznom delu sekcije.
 * Čisto ukras: ne hvata klikove i čitači ekrana ga preskaču.
 */
export function ZnakPozadina({
  polozaj = 'desno-dole',
  velicina = 'w-[260px] sm:w-[360px] lg:w-[460px]',
  samoDesktop = false,
}: ZnakPozadinaProps) {
  return (
    <img
      src={asset('/assets/agape-znak.png')}
      alt=""
      aria-hidden="true"
      decoding="async"
      loading="lazy"
      className={`pointer-events-none select-none absolute z-0 opacity-[0.055] ${
        POLOZAJI[polozaj]
      } ${velicina} ${samoDesktop ? 'hidden lg:block' : ''}`}
    />
  );
}
