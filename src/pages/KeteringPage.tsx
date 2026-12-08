import { useState } from 'react';
import { MapPin, ChevronDown, Phone, Check } from 'lucide-react';
import {
  POSNA_TRPEZA,
  CATERING_FAQ,
  CATERING_PACKAGES,
  CATERING_ZONES,
  CONTACT,
  IMAGES,
  type InquirySubmission,
  type RoutePath,
} from '../data/agapeData';
import { ResilientImage } from '../components/ResilientImage';
import { IncludedGrid } from '../components/IncludedGrid';
import { GallerySection } from '../components/GallerySection';
import { InquirySection } from '../components/InquirySection';

interface KeteringPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onInquirySuccess: (submission: InquirySubmission) => void;
}

export function KeteringPage({ onNavigate, onInquirySuccess }: KeteringPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const scrollToForm = () => {
    document.getElementById('upit')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="agape-fade">
      {/* 1. HERO */}
      <section className="relative min-h-[420px] md:min-h-[480px] flex items-end bg-[#2C1E15] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.ketering}
            alt="Kompletna Agape ketering postavka sa tanjirima, drvenim stalcima, kanapeima, mini burgerima i toplim posudama"
            objectPosition="center 68%"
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
          <p className="text-[15px] text-[#E8CFA1]">Restoran Agape · Mladenovac</p>
          <h1 className="mt-2 font-serif text-[34px] sm:text-[46px] leading-[1.14] font-semibold text-[#FDFBF7] max-w-2xl">
            Ketering u Mladenovcu i okolini
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center justify-center min-h-[50px] px-7 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors cursor-pointer"
            >
              Zatraži ketering ponudu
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

      {/* 2. UVOD */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4 text-[18px] text-[#3D2B1F] leading-[1.7]">
            <p>
              Ketering kod nas nije samo dostava tacni na vrata. Dolazimo ranije na vašu adresu — u
              kuću, dvorište, firmu ili dečiju igraonicu — i postavljamo kompletnu trpezu sa
              lanenim stolnjacima, cvetnom dekoracijom i posuđem.
            </p>
            <p className="text-[#6B5B4E]">
              Bilo da organizujete krštenje, dečiji rođendan, porodičnu slavu ili svadbu na
              otvorenom, predlažemo meni prema broju gostiju i starosnoj strukturi, a ponudu
              šaljemo u roku od 24 sata.
            </p>
          </div>
        </div>
      </section>

      {/* 3. TRI PAKETA U TABELI */}
      <section className="py-16 lg:py-24 border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
              Ketering paketi
            </h2>
            <p className="mt-3 text-[17px] text-[#6B5B4E]">
              Svaki paket prilagođavamo broju gostiju i vašim željama. Tačnu cenu po osobi šaljemo
              u roku od 24 sata od upita.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="mt-10 hidden md:block bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] overflow-hidden shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5DBC9] bg-[#EFE7D8]/60 text-[14px] font-semibold text-[#3D2B1F]">
                  <th className="py-4 px-6 w-[20%]">Paket</th>
                  <th className="py-4 px-6 w-[28%]">Za koga</th>
                  <th className="py-4 px-6 w-[34%]">Šta sadrži</th>
                  <th className="py-4 px-6 w-[18%]">Cena</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DFD0] text-[16px]">
                {CATERING_PACKAGES.map((pkg) => (
                  <tr key={pkg.name} className="align-top">
                    <td className="py-5 px-6 font-serif text-[20px] font-semibold text-[#3D2B1F]">
                      {pkg.name}
                    </td>
                    <td className="py-5 px-6 text-[#6B5B4E] leading-relaxed">{pkg.audience}</td>
                    <td className="py-5 px-6 text-[#3D2B1F] leading-relaxed">{pkg.includes}</td>
                    <td className="py-5 px-6 text-[15px] text-[#4A5D45] font-medium">
                      {pkg.priceNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="mt-8 md:hidden space-y-5">
            {CATERING_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-6 shadow-[0_1px_3px_rgba(61,43,31,0.05)] space-y-3"
              >
                <h3 className="font-serif text-[22px] font-semibold text-[#3D2B1F]">{pkg.name}</h3>
                <div>
                  <div className="text-[13px] font-semibold text-[#6B5B4E]">Za koga</div>
                  <p className="text-[16px] text-[#3D2B1F] mt-0.5">{pkg.audience}</p>
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-[#6B5B4E]">Šta sadrži</div>
                  <p className="text-[16px] text-[#3D2B1F] mt-0.5">{pkg.includes}</p>
                </div>
                <div className="pt-2 border-t border-[#EFE7D8] text-[15px] font-medium text-[#4A5D45]">
                  {pkg.priceNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ŠTA JE UKLJUČENO */}
      <IncludedGrid
        heading="Šta je uključeno u našu ketering organizaciju"
        subheading="Sve elemente dogovaramo unapred — od izbora zalogaja do broja konobara i raspremanja."
      />

      {/* 5. POSNA VARIJANTA */}
      <section
        id="posna-trpeza"
        className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9] scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-full bg-[#EFE7D8]">
              <ResilientImage
                src={IMAGES.posnaTrpeza}
                alt="Posna slavska trpeza Restorana Agape: posna predjela, rolnice, prebranac i riba na drvenom poslužavniku"
                objectPosition="center"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[14px] font-medium text-[#4A5D45]">Posni ketering</p>
              <h2 className="mt-2 font-serif text-[28px] sm:text-[34px] leading-[1.2] font-semibold text-[#3D2B1F]">
                Sve za vašu posnu slavsku trpezu na jednom mestu
              </h2>
              <p className="mt-4 text-[17px] text-[#6B5B4E] leading-relaxed">
                Dočekajte svoje goste uz bogatu, ukusnu i pažljivo pripremljenu trpezu, a pripremu
                hrane prepustite nama. Od predjela do glavnog jela — sve što je potrebno da vaša
                slavska trpeza bude potpuna.
              </p>

              <ul className="mt-5 space-y-2">
                {POSNA_TRPEZA.map((stavka) => (
                  <li key={stavka} className="flex items-start gap-2.5 text-[16px] text-[#3D2B1F]">
                    <Check className="w-[18px] h-[18px] text-[#4A5D45] mt-[3px] shrink-0" strokeWidth={2} />
                    <span>{stavka}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[16px] text-[#6B5B4E] leading-relaxed">
                Porudžbinu rezervišite na vreme — u danima posta termini se brzo popune.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center min-h-[48px] px-6 text-[15px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors cursor-pointer"
                >
                  Zatraži ponudu za posnu trpezu
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ZONA IZLASKA */}
      <section className="py-16 lg:py-24 border-t border-[#E5DBC9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-7 sm:p-10 shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-[#B88A3E] mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <h2 className="font-serif text-[26px] sm:text-[32px] leading-[1.2] font-semibold text-[#3D2B1F]">
                  Zona izlaska na teren
                </h2>
                <p className="mt-3 text-[17px] text-[#6B5B4E] max-w-3xl leading-relaxed">
                  Ketering dostavljamo i postavljamo na teritoriji opštine Mladenovac i okoline,
                  uključujući kućne adrese, svečane prostore i dečije igraonice (redovno sarađujemo
                  sa igraonicom Play Land).
                </p>
                <p className="mt-5 text-[16px] font-medium text-[#3D2B1F] flex flex-wrap items-center gap-x-3 gap-y-2">
                  {CATERING_ZONES.map((zone, idx) => (
                    <span key={zone} className="inline-flex items-center gap-3">
                      <span>{zone}</span>
                      {idx < CATERING_ZONES.length - 1 && (
                        <span className="text-[#B88A3E]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALERIJA KETERINGA */}
      <GallerySection
        id="galerija-keteringa"
        heading="Galerija keteringa"
        subheading="Kadrovi sa proslava, krštenja, slava i poslovnih događaja na lokacijama naših klijenata."
        filterService="ketering"
        showCategoryTabs={false}
        onNavigate={onNavigate}
      />

      {/* 8. ČESTA PITANJA */}
      <section className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
            Česta pitanja o keteringu
          </h2>

          <div className="mt-8 divide-y divide-[#E5DBC9] border-y border-[#E5DBC9]">
            {CATERING_FAQ.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-serif text-[20px] font-semibold text-[#3D2B1F] group-hover:text-[#B88A3E] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B88A3E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[16px] text-[#6B5B4E] leading-relaxed pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FORMA */}
      <InquirySection defaultWhere="Ketering kod mene" onSuccess={onInquirySuccess} />
    </div>
  );
}
