import { CheckCircle2, Phone, MessageCircle, ArrowLeft } from 'lucide-react';
import { CONTACT, type InquirySubmission, type RoutePath,
  toHref,
} from '../data/agapeData';

interface HvalaPageProps {
  submission: InquirySubmission | null;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function HvalaPage({ submission, onNavigate }: HvalaPageProps) {
  const viberText = submission
    ? encodeURIComponent(
        `Zdravo, upravo sam poslao/la upit na sajtu Restoran Agape (${submission.tipDogadjaja}, ${submission.gde}, datum: ${submission.datum}, gostiju: ${submission.brojGostiju}). Ime: ${submission.ime}, tel: ${submission.telefon}.`,
      )
    : encodeURIComponent('Zdravo, poslao/la sam upit za proslavu/ketering putem sajta Restoran Agape.');

  const viberHref = `viber://chat?number=%2B${CONTACT.phoneCateringViber}&draft=${viberText}`;

  const dostavljeno = submission?.dostavljeno ?? false;

  return (
    <section className="py-20 lg:py-[120px] agape-fade">
      <div className="max-w-[760px] mx-auto px-5 sm:px-8">
        <div className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-7 sm:p-12 shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
          <CheckCircle2 className="w-11 h-11 text-[#4A5D45]" strokeWidth={1.4} />

          <h1 className="mt-5 font-serif text-[32px] sm:text-[40px] leading-[1.18] font-semibold text-[#3D2B1F]">
            {dostavljeno ? 'Hvala na upitu' : 'Upit je spreman — pošaljite ga'}
          </h1>

          {dostavljeno ? (
            <p className="mt-4 text-[18px] text-[#3D2B1F] leading-relaxed">
              Primili smo vaše podatke i javljamo se u roku od 24 sata. Ako vam treba brže —
              pozovite{' '}
              <a
                href={CONTACT.phoneCateringHref}
                className="font-semibold underline decoration-[#B88A3E] underline-offset-4 hover:text-[#B88A3E] tabular-nums"
              >
                {CONTACT.phoneCatering}
              </a>
              .
            </p>
          ) : (
            <p className="mt-4 text-[18px] text-[#3D2B1F] leading-relaxed">
              Ostao je još jedan korak. Vaš upit je pripremljen ispod — pošaljite ga dugmetom
              „Pošalji na Viber" ili nas pozovite na{' '}
              <a
                href={CONTACT.phoneCateringHref}
                className="font-semibold underline decoration-[#B88A3E] underline-offset-4 hover:text-[#B88A3E] tabular-nums"
              >
                {CONTACT.phoneCatering}
              </a>
              . Javljamo se u roku od 24 sata.
            </p>
          )}

          {submission && (
            <div className="mt-8 pt-6 border-t border-[#E8DFD0]">
              <h2 className="font-serif text-[20px] font-semibold text-[#3D2B1F]">
                Rezime vašeg upita
              </h2>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
                <div>
                  <dt className="text-[#6B5B4E]">Ime i prezime</dt>
                  <dd className="font-medium text-[#3D2B1F]">{submission.ime}</dd>
                </div>
                <div>
                  <dt className="text-[#6B5B4E]">Telefon</dt>
                  <dd className="font-medium text-[#3D2B1F] tabular-nums">{submission.telefon}</dd>
                </div>
                <div>
                  <dt className="text-[#6B5B4E]">Tip događaja</dt>
                  <dd className="font-medium text-[#3D2B1F]">{submission.tipDogadjaja}</dd>
                </div>
                <div>
                  <dt className="text-[#6B5B4E]">Lokacija</dt>
                  <dd className="font-medium text-[#3D2B1F]">{submission.gde}</dd>
                </div>
                <div>
                  <dt className="text-[#6B5B4E]">Datum</dt>
                  <dd className="font-medium text-[#3D2B1F] tabular-nums">{submission.datum}</dd>
                </div>
                <div>
                  <dt className="text-[#6B5B4E]">Broj gostiju</dt>
                  <dd className="font-medium text-[#3D2B1F] tabular-nums">
                    {submission.brojGostiju}
                  </dd>
                </div>
                {submission.poruka && (
                  <div className="sm:col-span-2">
                    <dt className="text-[#6B5B4E]">Napomena</dt>
                    <dd className="font-medium text-[#3D2B1F]">{submission.poruka}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href={viberHref}
              className={
                dostavljeno
                  ? 'inline-flex items-center justify-center gap-2 min-h-[50px] px-6 text-[16px] font-medium text-[#3D2B1F] border border-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFBF7] rounded-[4px] transition-colors order-2'
                  : 'inline-flex items-center justify-center gap-2 min-h-[50px] px-6 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors'
              }
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>{dostavljeno ? 'Pošalji i na Viber' : 'Pošalji na Viber'}</span>
            </a>
            <a
              href={CONTACT.phoneCateringHref}
              className={
                dostavljeno
                  ? 'inline-flex items-center justify-center gap-2 min-h-[50px] px-6 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors order-1 tabular-nums'
                  : 'inline-flex items-center justify-center gap-2 min-h-[50px] px-6 text-[16px] font-medium text-[#3D2B1F] border border-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFBF7] rounded-[4px] transition-colors tabular-nums'
              }
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              <span>Pozovi {CONTACT.phoneCatering}</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E8DFD0]">
            <a
              href={toHref("/")}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[#6B5B4E] hover:text-[#3D2B1F] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Nazad na početnu stranu</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
