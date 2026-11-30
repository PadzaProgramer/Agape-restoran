import { Phone } from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  type InquirySubmission,
  type RoutePath,
} from '../data/agapeData';
import { ResilientImage } from '../components/ResilientImage';
import { GallerySection } from '../components/GallerySection';
import { InquirySection } from '../components/InquirySection';

interface SlatkiStoPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onInquirySuccess: (submission: InquirySubmission) => void;
}

const SWEET_TABLE_ELEMENTS = [
  'Desert čašice sa Agape pečatom — tiramisu, čizkejk sa malinom i kremasti dezerti',
  'Upakovani slatki paketići za goste sa mašnama usklađenim uz temu proslave',
  'Svečane torte, ručno rađeni sitni kolači i sezonsko voće',
  'Stalci, sveće, cvetni detalji i laneni stolnjaci',
  'Kompletna postavka i dekoracija u našem restoranu ili na vašoj adresi',
];

export function SlatkiStoPage({ onNavigate, onInquirySuccess }: SlatkiStoPageProps) {
  const scrollToForm = () => {
    document.getElementById('upit')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="agape-fade">
      {/* 1. HERO */}
      <section className="relative min-h-[460px] md:min-h-[540px] flex items-end bg-[#2C1E15] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.slatkiSto}
            alt="Desert čašice sa Agape pečatom — tiramisu i čizkejk sa malinom na slatkom stolu uz upaljene sveće"
            objectPosition="center 65%"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#24170F]/86 via-[#24170F]/48 to-[#24170F]/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-14 md:py-16">
          <p className="text-[15px] text-[#E8CFA1]">Mladenovac i okolina</p>
          <h1 className="mt-2 font-serif text-[34px] sm:text-[48px] leading-[1.12] font-semibold text-[#FDFBF7] max-w-2xl">
            Slatki sto za vašu proslavu
          </h1>
          <p className="mt-3 text-[18px] text-[#F4ECE0] max-w-xl">
            Kolači, torte, sezonsko voće i dekoracija složeni u sto koji gosti fotografišu pre nego
            što ga dotaknu.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center justify-center min-h-[50px] px-7 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors cursor-pointer"
            >
              Zatraži slatki sto
            </button>
            <a
              href={CONTACT.phoneCateringHref}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 text-[16px] font-medium text-[#FDFBF7] border border-[#FDFBF7]/75 hover:bg-[#FDFBF7]/15 rounded-[4px] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              <span>{CONTACT.phoneCatering}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2 & 3. ŠTA ULAZI + PRILAGOĐAVANJE TEMI I BOJAMA (koncizno — 20% tekst, 80% fotografije) */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-[28px] sm:text-[34px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Šta ulazi u postavku slatkog stola
            </h2>
            <ul className="space-y-2.5 text-[17px] text-[#6B5B4E] list-disc pl-5 marker:text-[#B88A3E]">
              {SWEET_TABLE_ELEMENTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-7 sm:p-8 shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
            <h2 className="font-serif text-[26px] sm:text-[30px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Prilagođavanje temi i bojama proslave
            </h2>
            <p className="mt-3 text-[17px] text-[#6B5B4E] leading-relaxed">
              Boju stolnjaka, cveće, detalje na torti i izabrane kolače usklađujemo sa temom vašeg
              krštenja, prvog rođendana ili svadbe. Možete ga naručiti kao samostalan proizvod na
              vašoj adresi ili uz ketering i proslavu u našem restoranu.
            </p>
          </div>
        </div>
      </section>

      {/* 4. VELIKA GALERIJA */}
      <GallerySection
        id="galerija-slatki-sto"
        heading="Galerija slatkih stolova"
        subheading="Kliknite na bilo koju fotografiju za uvećan prikaz detalja postavke i kolača."
        filterService="slatki-sto"
        showCategoryTabs={false}
        onNavigate={onNavigate}
      />

      {/* 5. FORMA SA PREDIZABRANIM TIPOM UPITA „SLATKI STO“ */}
      <InquirySection
        defaultEventType="Slatki sto"
        defaultWhere="Ketering kod mene"
        onSuccess={onInquirySuccess}
      />
    </div>
  );
}
