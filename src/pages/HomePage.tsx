import {
  Phone,
  ClipboardList,
  Sparkles,
  HeartHandshake,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import {
  COLLABORATION_STEPS,
  CONTACT,
  FACEBOOK_REVIEWS,
  IMAGES,
  SERVICE_CARDS,
  type InquirySubmission,
  type RoutePath,
  toHref,
} from '../data/agapeData';
import { ResilientImage } from '../components/ResilientImage';
import { IncludedGrid } from '../components/IncludedGrid';
import { GallerySection } from '../components/GallerySection';
import { InquirySection } from '../components/InquirySection';

interface HomePageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onInquirySuccess: (submission: InquirySubmission) => void;
}

function getStepIcon(icon: (typeof COLLABORATION_STEPS)[number]['icon']) {
  const props = { className: 'w-6 h-6 text-[#B88A3E]', strokeWidth: 1.4 };
  switch (icon) {
    case 'phone':
      return <Phone {...props} />;
    case 'clipboard':
      return <ClipboardList {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
  }
}

export function HomePage({ onNavigate, onInquirySuccess }: HomePageProps) {
  const scrollToForm = () => {
    document.getElementById('upit')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="agape-fade">
      {/* 1. HERO */}
      <section className="relative min-h-[85svh] md:min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#2C1E15]">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.hero}
            alt="Sala sa izlazom na terasu i kompletna Agape ketering postavka na tri stola sa toplom trpezom i slanim zalogajima"
            objectPosition="center 58%"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#24170F]/88 via-[#24170F]/68 to-[#24170F]/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="text-[15px] sm:text-[16px] font-medium tracking-wide text-[#E8CFA1]">
              Mladenovac i okolina
            </p>
            <h1 className="mt-3 font-serif text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.12] font-semibold text-[#FDFBF7]">
              Proslave i ketering, od prvog detalja do poslednjeg zalogaja
            </h1>
            <p className="mt-5 text-[18px] sm:text-[19px] leading-[1.6] text-[#F4ECE0] max-w-xl">
              Hrana, postavka, dekoracija i posluženje — vi slavite, mi brinemo o ostalom.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center min-h-[52px] px-7 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Zatraži ponudu
              </button>
              <a
                href={CONTACT.phoneRestaurantHref}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 text-[16px] font-medium text-[#FDFBF7] bg-[#24170F]/35 hover:bg-[#FDFBF7]/15 border border-[#FDFBF7]/75 rounded-[4px] transition-colors duration-150 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <span>{CONTACT.phoneRestaurant}</span>
              </a>
            </div>

            <p className="mt-6 text-[14px] text-[#E5DAC8] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>96% preporuka</span>
              <span aria-hidden="true">·</span>
              <span>21 recenzija na Facebooku</span>
              <span aria-hidden="true">·</span>
              <span>Kosmajska 21, Mladenovac</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. TRI KARTICE USLUGA */}
      <section className="py-12 sm:py-16 lg:py-[120px]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Tri načina na koje nosimo vašu proslavu
            </h2>
            <p className="mt-3 text-[17px] text-[#6B5B4E]">
              Bilo da slavite kod kuće, u igraonici ili u našoj sali i bašti, svaki detalj trpeze
              preuzima naš tim.
            </p>
          </div>

          <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.href}
                className="group w-[82%] shrink-0 snap-start sm:w-auto sm:shrink md:w-auto bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] shadow-[0_1px_3px_rgba(61,43,31,0.05)] overflow-hidden flex flex-col"
              >
                <a
                  href={card.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(card.href);
                  }}
                  className="block aspect-[4/3] overflow-hidden bg-[#EFE7D8]"
                >
                  <ResilientImage
                    src={card.image}
                    alt={card.alt}
                    objectPosition={card.objectPosition}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-serif text-[23px] font-semibold text-[#3D2B1F]">
                    <a
                      href={card.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(card.href);
                      }}
                      className="hover:text-[#B88A3E] transition-colors"
                    >
                      {card.title}
                    </a>
                  </h3>
                  <p className="mt-2.5 text-[16px] text-[#6B5B4E] leading-relaxed flex-1">
                    {card.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#EFE7D8]">
                    <a
                      href={card.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(card.href);
                      }}
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#3D2B1F] hover:text-[#B88A3E] transition-colors"
                    >
                      <span>{card.linkLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KAKO IZGLEDA SARADNJA */}
      <section className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Kako izgleda saradnja
            </h2>
            <p className="mt-3 text-[17px] text-[#6B5B4E]">
              Bez jurnjave po radnjama i brige oko posluženja — četiri jednostavna koraka do
              spremnog stola.
            </p>
          </div>

          <ol className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {COLLABORATION_STEPS.map((step) => (
              <li
                key={step.number}
                className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-4 sm:p-6 shadow-[0_1px_3px_rgba(61,43,31,0.05)]"
              >
                <div className="flex items-center justify-between mb-5">
                  {getStepIcon(step.icon)}
                  <span className="font-serif text-[22px] text-[#B88A3E] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-serif text-[21px] font-semibold text-[#3D2B1F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[16px] text-[#6B5B4E] leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CRNO-BELI PRESEK EKIPE TOKOM POSTAVKE (PDF strana 11) */}
      <section aria-label="Ekipa restorana Agape tokom postavke" className="border-t border-[#E5DBC9]">
        <div className="relative h-[280px] sm:h-[380px] lg:h-[440px] w-full overflow-hidden bg-[#2C241E]">
          <ResilientImage
            src={IMAGES.ekipaBw}
            alt="Crno-bela fotografija tima restorana Agape tokom završne postavke keteringa i drvenih stalaka"
            objectPosition="center 28%"
            className="w-full h-full object-cover grayscale contrast-[1.06]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#24170F]/72 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 max-w-[1200px] mx-auto px-5 sm:px-8 pb-6 sm:pb-8">
            <p className="font-serif italic text-[18px] sm:text-[22px] text-[#FDFBF7] max-w-2xl">
              „Od prvog detalja do poslednjeg zalogaja — naš tim brine da svaki događaj izgleda i
              bude baš onako kako ste zamislili.“
            </p>
            <p className="mt-1.5 text-[13px] text-[#E5DAC8]">
              Ekipa Restorana Agape tokom pripreme postavke · Mladenovac
            </p>
          </div>
        </div>
      </section>

      {/* 4. ŠTA JE UKLJUČENO */}
      <IncludedGrid />

      {/* 5. GALERIJA PO TIPU DOGAĐAJA */}
      <GallerySection id="galerija" onNavigate={onNavigate} />

      {/* 6. POSNA TRPEZA */}
      <section className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] overflow-hidden shadow-[0_1px_3px_rgba(61,43,31,0.05)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-full bg-[#EFE7D8]">
              <ResilientImage
                src={IMAGES.posnaTrpeza}
                alt="Kanapei sa dimljenim lososom i pečenim bademom na crnim pločama — posna i slavska trpeza Restorana Agape"
                objectPosition="center 68%"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[14px] font-medium text-[#4A5D45]">Posebna ponuda za slave i post</p>
              <h2 className="mt-2 font-serif text-[28px] sm:text-[34px] leading-[1.2] font-semibold text-[#3D2B1F]">
                Posna trpeza koja ne izgleda kao kompromis
              </h2>
              <p className="mt-4 text-[17px] text-[#6B5B4E] leading-relaxed">
                Isti izbor, ista dekoracija, isti broj zalogaja — za goste koji poste i one koji ne
                poste, na istom stolu. Pripremamo kompletnu posnu trpezu za slave, krštenja i
                porodična okupljanja u Mladenovcu i okolini.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center min-h-[48px] px-6 text-[15px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors cursor-pointer"
                >
                  Zatraži posni meni
                </button>
                <a
                  href={toHref("/ketering-mladenovac#posna-trpeza")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/ketering-mladenovac', 'posna-trpeza');
                  }}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E] underline-offset-4 transition-colors"
                >
                  <span>Detaljnije o posnoj trpezi</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RECENZIJE */}
      <section className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-serif text-[40px] sm:text-[52px] leading-none font-semibold text-[#3D2B1F] tabular-nums">
                96% preporuka
              </p>
              <p className="mt-2.5 text-[17px] text-[#6B5B4E]">
                Na osnovu 21 recenzije gostiju na zvaničnoj Facebook stranici Restorana Agape.
              </p>
            </div>
            <a
              href={CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E] underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Pogledajte sve recenzije na Facebooku</span>
              <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
            {FACEBOOK_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="w-[82%] shrink-0 snap-start sm:w-auto sm:shrink md:w-auto bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-6 sm:p-7 shadow-[0_1px_3px_rgba(61,43,31,0.05)] flex flex-col justify-between"
              >
                <p className="font-serif text-[18px] leading-[1.6] text-[#3D2B1F]">
                  {review.quote}
                </p>
                <footer className="mt-5 pt-4 border-t border-[#EFE7D8] flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#6B5B4E]">
                  <span className="font-medium text-[#3D2B1F]">{review.author}</span>
                  <span>
                    {review.context} · {review.source}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DNEVNI RUČAK (USKA TRAKA) */}
      <section className="py-7 bg-[#EFE7D8] border-y border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[16px] sm:text-[17px] text-[#3D2B1F]">
            <span className="font-semibold">Kuvani ručak svakog radnog dana</span> — poručite na{' '}
            <a
              href={CONTACT.phoneRestaurantHref}
              className="font-semibold underline decoration-[#B88A3E] underline-offset-4 hover:text-[#B88A3E] tabular-nums"
            >
              {CONTACT.phoneRestaurant}
            </a>{' '}
            ili preko Trčka.
          </p>
          <a
            href={CONTACT.trckoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 text-[15px] font-medium text-[#3D2B1F] border border-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFBF7] rounded-[4px] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Poruči preko Trčka</span>
            <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>
      </section>

      {/* 9. FORMA, MAPA I KONTAKT */}
      <InquirySection defaultWhere="Ketering kod mene" onSuccess={onInquirySuccess} />
    </div>
  );
}
