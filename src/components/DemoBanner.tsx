/**
 * Traka koja jasno označava da je ovo predlog dizajna, a ne zvanični sajt lokala.
 * Uključuje se build promenljivom VITE_DEMO=true; na produkcijskom buildu je nema.
 */
export function DemoBanner() {
  if (import.meta.env.VITE_DEMO !== 'true') return null;

  return (
    <div
      role="note"
      className="bg-[#3D2B1F] text-[#FDFBF7] text-[13px] sm:text-[14px] leading-snug px-5 py-2.5 text-center"
    >
      <strong className="font-semibold">Predlog dizajna — demo verzija.</strong>{' '}
      <span className="text-[#E5DBC9]">
        Fotografije i deo podataka su privremeni i menjaju se pre objave.
      </span>
    </div>
  );
}
