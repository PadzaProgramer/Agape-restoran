import { Phone, Check } from 'lucide-react';
import {
  CONTACT,
  HALL_FEATURES,
  IMAGES,
  RESTAURANT_EVENT_TYPES,
  type InquirySubmission,
  type RoutePath,
} from '../data/agapeData';
import { ResilientImage } from '../components/ResilientImage';
import { GallerySection } from '../components/GallerySection';
import { InquirySection } from '../components/InquirySection';

interface ProslavePageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onInquirySuccess: (submission: InquirySubmission) => void;
}

const HALL_RENTAL_INCLUDED = [
  'Kompletna priprema i svečana postavka stolova sa lanenim stolnjacima',
  'Osoblje za doček i posluženje gostiju tokom cele proslave',
  'Dogovoren mrsni, posni ili kombinovani meni sa pićem po želji',
  'Korišćenje klimatizovane sale i natkrivene bašte bez dodatnog zakupa prostora',
  'Mogućnost dodavanja slatkog stola i cvetne dekoracije u istom aranžmanu',
  'Raspremanje prostora nakon završetka proslave',
];

export function ProslavePage({ onNavigate, onInquirySuccess }: ProslavePageProps) {
  const scrollToForm = () => {
    document.getElementById('upit')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="agape-fade">
      {/* 1. HERO */}
      <section className="relative min-h-[420px] md:min-h-[480px] flex items-end bg-[#2C1E15] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.proslave}
            alt="Svečana sala Restorana Agape u Kosmajskoj 21 u Mladenovcu sa belim stolnjacima, šampanj mašnama i znakom Agape"
            objectPosition="center center"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#24170F]/88 via-[#24170F]/55 to-[#24170F]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-14 md:py-16">
          <p className="text-[15px] text-[#E8CFA1]">Kosmajska 21 · Mladenovac</p>
          <h1 className="mt-2 font-serif text-[34px] sm:text-[46px] leading-[1.14] font-semibold text-[#FDFBF7] max-w-2xl">
            Proslave u restoranu Agape
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center justify-center min-h-[50px] px-7 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors cursor-pointer"
            >
              Proverite slobodan termin
            </button>
            <a
              href={CONTACT.phoneRestaurantHref}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 text-[16px] font-medium text-[#FDFBF7] border border-[#FDFBF7]/75 hover:bg-[#FDFBF7]/15 rounded-[4px] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              <span>{CONTACT.phoneRestaurant}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. SALA: KAPACITET I KARAKTERISTIKE */}
      <section className="py-12 sm:py-16 lg:py-[120px]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Sala po meri porodičnih i svečanih proslava
            </h2>
            <p className="mt-3 text-[17px] text-[#6B5B4E] leading-relaxed">
              Naša sala u Kosmajskoj 21 osmišljena je za proslave gde želite toplu, intimnu
              atmosferu i besprekornu organizaciju bez gužve velikih hala. Vi dolazite sa gostima —
              mi smo već sve postavili.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <figure className="lg:col-span-7 bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] overflow-hidden shadow-[0_1px_3px_rgba(61,43,31,0.05)] flex flex-col">
              <div className="aspect-[4/3] lg:flex-1 bg-[#EFE7D8] overflow-hidden">
                <ResilientImage
                  src={IMAGES.salaStolovi}
                  alt="Postavljena sala Restorana Agape sa belim stolnjacima, šampanj mašnama i osvetljenom vinskom policom"
                  objectPosition="center center"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-[14px] text-[#6B5B4E]">
                Svetla sala u Kosmajskoj 21 sa prilagodljivim rasporedom stolova za do 95 gostiju.
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] overflow-hidden shadow-[0_1px_3px_rgba(61,43,31,0.05)] flex flex-col">
              <div className="aspect-[4/3] lg:flex-1 bg-[#EFE7D8] overflow-hidden">
                <ResilientImage
                  src={IMAGES.salaZid}
                  alt="Prepoznatljiv zid sale Restorana Agape sa porukom Ko veruje da nam je samo ljubav potrebna njegova trpeza je agape"
                  objectPosition="center 32%"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-[14px] text-[#6B5B4E]">
                „Ko veruje da nam je samo ljubav potrebna, njegova trpeza je agape.“
              </figcaption>
            </figure>
          </div>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HALL_FEATURES.map((feat) => (
              <div
                key={feat.label}
                className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-6 shadow-[0_1px_3px_rgba(61,43,31,0.05)]"
              >
                <dt className="text-[14px] text-[#6B5B4E]">{feat.label}</dt>
                <dd className="mt-1.5 font-serif text-[21px] font-semibold text-[#3D2B1F]">
                  {feat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. BAŠTA I TERASA */}
      <section className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[14px] font-medium text-[#4A5D45]">Letnja varijanta</p>
              <h2 className="mt-2 font-serif text-[28px] sm:text-[34px] leading-[1.2] font-semibold text-[#3D2B1F]">
                Natkrivena bašta i terasa za proslave na otvorenom
              </h2>
              <p className="mt-4 text-[17px] text-[#6B5B4E] leading-relaxed">
                Tokom toplijih meseci, proslava se prirodno širi u našu zelenu, natkrivenu baštu.
                Prostor je idealan za dnevna krštenja, rođendane i ceremonije venčanja na otvorenom
                — sve na jednoj lokaciji u Mladenovcu, bez potrebe da gosti menjaju adresu.
              </p>
            </div>
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-full bg-[#EFE7D8]">
              <ResilientImage
                src={IMAGES.basta}
                alt="Letnja postavka švedskog stola na otvorenom u zlatnom satu za proslave u bašti i na terasi"
                objectPosition="center 62%"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. TIPOVI DOGAĐAJA */}
      <section className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Kakve proslave organizujemo
            </h2>
            <p className="mt-3 text-[17px] text-[#6B5B4E]">
              Prilagođavamo raspored stolova, tok posluženja i dekoraciju karakteru svakog događaja.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESTAURANT_EVENT_TYPES.map((event) => (
              <div
                key={event.title}
                className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-6 shadow-[0_1px_3px_rgba(61,43,31,0.05)]"
              >
                <h3 className="font-serif text-[22px] font-semibold text-[#3D2B1F]">
                  {event.title}
                </h3>
                <p className="mt-2.5 text-[16px] text-[#6B5B4E] leading-relaxed">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ŠTA JE UKLJUČENO U ZAKUP SALE */}
      <section className="py-16 lg:py-24 border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-7 sm:p-10 shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
            <h2 className="font-serif text-[28px] sm:text-[34px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Šta je uključeno kada slavite u Agapeu
            </h2>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {HALL_RENTAL_INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px] text-[#3D2B1F]">
                  <Check className="w-5 h-5 text-[#4A5D45] mt-0.5 shrink-0" strokeWidth={1.6} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. GALERIJA SALE */}
      <GallerySection
        id="galerija-sale"
        heading="Galerija sale i bašte"
        subheading="Ambijent restorana tokom proslava. Pozovite nas na 060 091 1172 ako želite da pogledate prazan prostor uživo pre rezervacije."
        filterService="proslave"
        showCategoryTabs={false}
        onNavigate={onNavigate}
      />

      {/* 7. FORMA */}
      <InquirySection defaultWhere="U restoranu" onSuccess={onInquirySuccess} />
    </div>
  );
}
