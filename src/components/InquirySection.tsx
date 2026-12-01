import { useRef, useState, type FormEvent } from 'react';
import { MapPin, Phone, Clock, ExternalLink, AlertCircle } from 'lucide-react';
import { CONTACT, type InquirySubmission } from '../data/agapeData';
import { ZnakPozadina } from './ZnakPozadina';

interface InquirySectionProps {
  defaultEventType?: string;
  defaultWhere?: 'U restoranu' | 'Ketering kod mene';
  onSuccess: (submission: InquirySubmission) => void;
}

const EVENT_TYPE_OPTIONS = [
  'Rođendan',
  'Krštenje',
  'Svadba',
  'Slava',
  'Slatki sto',
  'Poslovno',
  'Drugo',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function InquirySection({
  defaultEventType = '',
  defaultWhere = 'Ketering kod mene',
  onSuccess,
}: InquirySectionProps) {
  const mountedAtRef = useRef<number>(Date.now());
  const today = getTodayIso();

  const [ime, setIme] = useState('');
  const [telefon, setTelefon] = useState('');
  const [imejl, setImejl] = useState('');
  const [tipDogadjaja, setTipDogadjaja] = useState(defaultEventType);
  const [gde, setGde] = useState<'U restoranu' | 'Ketering kod mene'>(defaultWhere);
  const [datum, setDatum] = useState('');
  const [brojGostiju, setBrojGostiju] = useState('');
  const [poruka, setPoruka] = useState('');
  const [saglasnost, setSaglasnost] = useState(false);
  // Hidden honeypot anti-spam field
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (!ime.trim() || ime.trim().length < 2) {
      next.ime = 'Unesite ime i prezime.';
    }
    const cleanPhone = telefon.replace(/[\s\-/()+]/g, '');
    if (!cleanPhone || cleanPhone.length < 7 || !/^\d+$/.test(cleanPhone)) {
      next.telefon = 'Unesite ispravan broj telefona (npr. 064 123 4567).';
    }
    if (imejl.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(imejl.trim())) {
      next.imejl = 'Unesite ispravnu imejl adresu ili ostavite polje prazno.';
    }
    if (!tipDogadjaja) {
      next.tipDogadjaja = 'Izaberite tip događaja.';
    }
    if (!gde) {
      next.gde = 'Izaberite da li je proslava u restoranu ili ketering na vašoj adresi.';
    }
    if (!datum) {
      next.datum = 'Izaberite okvirni datum proslave.';
    } else if (datum < today) {
      next.datum = 'Datum ne može biti u prošlosti.';
    }
    const guestNum = Number(brojGostiju);
    if (!brojGostiju || Number.isNaN(guestNum) || guestNum < 5 || guestNum > 500) {
      next.brojGostiju = 'Unesite okviran broj gostiju (između 5 i 500).';
    }
    if (!saglasnost) {
      next.saglasnost = 'Potrebna je saglasnost kako bismo mogli da odgovorimo na upit.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormNotice(null);

    // Silent honeypot check
    if (honeypot.trim().length > 0) {
      return;
    }

    // 3-second anti-spam timing check (per PDF spec page 10)
    const elapsedMs = Date.now() - mountedAtRef.current;
    if (elapsedMs < 3000) {
      setFormNotice(
        'Molimo sačekajte trenutak i ponovo kliknite na „Pošalji upit“.',
      );
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const fieldEl = document.getElementById(`upit-${firstKey}`);
      fieldEl?.focus();
      return;
    }

    setIsSubmitting(true);

    const payload: InquirySubmission = {
      ime: ime.trim(),
      telefon: telefon.trim(),
      imejl: imejl.trim(),
      tipDogadjaja,
      gde,
      datum,
      brojGostiju,
      poruka: poruka.trim(),
      poslatoU: new Date().toLocaleString('sr-RS'),
      dostavljeno: false,
    };

    // Upit se prosledjuje na endpoint (Formspree ili sopstveni webhook) iz VITE_FORM_ENDPOINT.
    // Ako endpoint nije podesen ili slanje padne, payload.dostavljeno ostaje false i
    // stranica "Hvala" trazi od gosta da upit posalje Viberom ili da pozove.
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        payload.dostavljeno = response.ok;
      } catch {
        payload.dostavljeno = false;
      }
    }

    try {
      sessionStorage.setItem('agape_last_inquiry', JSON.stringify(payload));
    } catch {
      // Ignore storage quota restrictions
    }

    setIsSubmitting(false);
    onSuccess(payload);
  };

  const inputBaseClass =
    'w-full min-h-[48px] px-3.5 py-2.5 text-[16px] text-[#3D2B1F] bg-[#FDFBF7] border rounded-[4px] transition-colors placeholder:text-[#6B5B4E]/65';

  return (
    <section
      id="upit"
      className="relative overflow-hidden py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9] scroll-mt-16"
    >
      <ZnakPozadina polozaj="desno-dole" samoDesktop />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-[30px] sm:text-[38px] leading-[1.18] font-semibold text-[#3D2B1F]">
            Recite nam šta planirate
          </h2>
          <p className="mt-3 text-[17px] text-[#6B5B4E]">
            Odgovaramo u roku od 24 sata sa predlogom trpeze i okvirnom ponudom. Bez obaveze.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: 9-Field Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-6 sm:p-8 shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
            <form
              name="agape-upit"
              method="POST"
              data-netlify="true"
              noValidate
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value="agape-upit" />

              {/* Hidden Honeypot Field (invisible to humans) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="upit-website">Ostavite ovo polje prazno</label>
                <input
                  id="upit-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {formNotice && (
                <div
                  role="alert"
                  className="p-3.5 rounded-[4px] bg-[#F7F1E6] border border-[#B88A3E] text-[15px] text-[#3D2B1F] flex items-start gap-2.5"
                >
                  <AlertCircle className="w-5 h-5 text-[#B88A3E] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{formNotice}</span>
                </div>
              )}

              {/* 1. Ime i prezime & 2. Telefon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="upit-ime"
                    className="block text-[15px] font-medium text-[#3D2B1F] mb-1.5"
                  >
                    Ime i prezime <span className="text-[#B88A3E]">*</span>
                  </label>
                  <input
                    id="upit-ime"
                    name="ime"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Npr. Jelena Petrović"
                    value={ime}
                    onChange={(e) => {
                      setIme(e.target.value);
                      if (errors.ime) setErrors((prev) => ({ ...prev, ime: '' }));
                    }}
                    aria-invalid={Boolean(errors.ime)}
                    className={`${inputBaseClass} ${
                      errors.ime ? 'border-[#9E3B2B]' : 'border-[#D9CEBC] focus:border-[#B88A3E]'
                    }`}
                  />
                  {errors.ime && (
                    <p className="mt-1.5 text-[14px] text-[#9E3B2B]">{errors.ime}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="upit-telefon"
                    className="block text-[15px] font-medium text-[#3D2B1F] mb-1.5"
                  >
                    Telefon <span className="text-[#B88A3E]">*</span>
                  </label>
                  <input
                    id="upit-telefon"
                    name="telefon"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="064 000 0000"
                    value={telefon}
                    onChange={(e) => {
                      setTelefon(e.target.value);
                      if (errors.telefon) setErrors((prev) => ({ ...prev, telefon: '' }));
                    }}
                    aria-invalid={Boolean(errors.telefon)}
                    className={`${inputBaseClass} tabular-nums ${
                      errors.telefon
                        ? 'border-[#9E3B2B]'
                        : 'border-[#D9CEBC] focus:border-[#B88A3E]'
                    }`}
                  />
                  {errors.telefon && (
                    <p className="mt-1.5 text-[14px] text-[#9E3B2B]">{errors.telefon}</p>
                  )}
                </div>
              </div>

              {/* 3. Imejl & 4. Tip događaja */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="upit-imejl"
                    className="block text-[15px] font-medium text-[#3D2B1F] mb-1.5"
                  >
                    Imejl <span className="text-[#6B5B4E] font-normal">(opciono)</span>
                  </label>
                  <input
                    id="upit-imejl"
                    name="imejl"
                    type="email"
                    autoComplete="email"
                    placeholder="Za slanje pisane ponude"
                    value={imejl}
                    onChange={(e) => {
                      setImejl(e.target.value);
                      if (errors.imejl) setErrors((prev) => ({ ...prev, imejl: '' }));
                    }}
                    aria-invalid={Boolean(errors.imejl)}
                    className={`${inputBaseClass} ${
                      errors.imejl ? 'border-[#9E3B2B]' : 'border-[#D9CEBC] focus:border-[#B88A3E]'
                    }`}
                  />
                  {errors.imejl && (
                    <p className="mt-1.5 text-[14px] text-[#9E3B2B]">{errors.imejl}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="upit-tipDogadjaja"
                    className="block text-[15px] font-medium text-[#3D2B1F] mb-1.5"
                  >
                    Tip događaja <span className="text-[#B88A3E]">*</span>
                  </label>
                  <select
                    id="upit-tipDogadjaja"
                    name="tipDogadjaja"
                    required
                    value={tipDogadjaja}
                    onChange={(e) => {
                      setTipDogadjaja(e.target.value);
                      if (errors.tipDogadjaja) {
                        setErrors((prev) => ({ ...prev, tipDogadjaja: '' }));
                      }
                    }}
                    aria-invalid={Boolean(errors.tipDogadjaja)}
                    className={`${inputBaseClass} ${
                      errors.tipDogadjaja
                        ? 'border-[#9E3B2B]'
                        : 'border-[#D9CEBC] focus:border-[#B88A3E]'
                    }`}
                  >
                    <option value="">Izaberite povod</option>
                    {EVENT_TYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.tipDogadjaja && (
                    <p className="mt-1.5 text-[14px] text-[#9E3B2B]">{errors.tipDogadjaja}</p>
                  )}
                </div>
              </div>

              {/* 5. Gde */}
              <fieldset>
                <legend className="block text-[15px] font-medium text-[#3D2B1F] mb-2">
                  Gde planirate proslavu? <span className="text-[#B88A3E]">*</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['Ketering kod mene', 'U restoranu'] as const).map((option) => {
                    const checked = gde === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-[4px] border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#F7F1E6] border-[#B88A3E] text-[#3D2B1F] font-medium'
                            : 'bg-[#FDFBF7] border-[#D9CEBC] text-[#6B5B4E] hover:border-[#B88A3E]/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name="gde"
                          value={option}
                          checked={checked}
                          onChange={() => setGde(option)}
                          className="accent-[#B88A3E] w-4 h-4 shrink-0"
                        />
                        <span className="text-[15px]">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* 6. Datum & 7. Broj gostiju */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="upit-datum"
                    className="block text-[15px] font-medium text-[#3D2B1F] mb-1.5"
                  >
                    Datum proslave <span className="text-[#B88A3E]">*</span>
                  </label>
                  <input
                    id="upit-datum"
                    name="datum"
                    type="date"
                    min={today}
                    required
                    value={datum}
                    onChange={(e) => {
                      setDatum(e.target.value);
                      if (errors.datum) setErrors((prev) => ({ ...prev, datum: '' }));
                    }}
                    aria-invalid={Boolean(errors.datum)}
                    className={`${inputBaseClass} tabular-nums ${
                      errors.datum ? 'border-[#9E3B2B]' : 'border-[#D9CEBC] focus:border-[#B88A3E]'
                    }`}
                  />
                  {errors.datum && (
                    <p className="mt-1.5 text-[14px] text-[#9E3B2B]">{errors.datum}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="upit-brojGostiju"
                    className="block text-[15px] font-medium text-[#3D2B1F] mb-1.5"
                  >
                    Broj gostiju <span className="text-[#B88A3E]">*</span>
                  </label>
                  <input
                    id="upit-brojGostiju"
                    name="brojGostiju"
                    type="number"
                    min={5}
                    max={500}
                    required
                    placeholder="Npr. 45"
                    value={brojGostiju}
                    onChange={(e) => {
                      setBrojGostiju(e.target.value);
                      if (errors.brojGostiju) {
                        setErrors((prev) => ({ ...prev, brojGostiju: '' }));
                      }
                    }}
                    aria-invalid={Boolean(errors.brojGostiju)}
                    className={`${inputBaseClass} tabular-nums ${
                      errors.brojGostiju
                        ? 'border-[#9E3B2B]'
                        : 'border-[#D9CEBC] focus:border-[#B88A3E]'
                    }`}
                  />
                  {errors.brojGostiju && (
                    <p className="mt-1.5 text-[14px] text-[#9E3B2B]">{errors.brojGostiju}</p>
                  )}
                </div>
              </div>

              {/* 8. Poruka */}
              <div>
                <label
                  htmlFor="upit-poruka"
                  className="block text-[15px] font-medium text-[#3D2B1F] mb-1.5"
                >
                  Poruka <span className="text-[#6B5B4E] font-normal">(opciono)</span>
                </label>
                <textarea
                  id="upit-poruka"
                  name="poruka"
                  rows={3}
                  placeholder="Imate li nešto posebno na umu? (npr. posna trpeza, tema slatkog stola, igraonica...)"
                  value={poruka}
                  onChange={(e) => setPoruka(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[16px] text-[#3D2B1F] bg-[#FDFBF7] border border-[#D9CEBC] focus:border-[#B88A3E] rounded-[4px] transition-colors placeholder:text-[#6B5B4E]/65 resize-y"
                />
              </div>

              {/* 9. Saglasnost */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    id="upit-saglasnost"
                    name="saglasnost"
                    type="checkbox"
                    required
                    checked={saglasnost}
                    onChange={(e) => {
                      setSaglasnost(e.target.checked);
                      if (errors.saglasnost) {
                        setErrors((prev) => ({ ...prev, saglasnost: '' }));
                      }
                    }}
                    aria-invalid={Boolean(errors.saglasnost)}
                    className="accent-[#B88A3E] w-4 h-4 mt-1 shrink-0"
                  />
                  <span className="text-[14px] text-[#6B5B4E] leading-relaxed">
                    Saglasan/a sam da Restoran Agape koristi unete podatke isključivo u svrhu
                    odgovora na moj upit.
                  </span>
                </label>
                {errors.saglasnost && (
                  <p className="mt-1.5 text-[14px] text-[#9E3B2B]">{errors.saglasnost}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[52px] px-8 text-[16px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] disabled:opacity-60 rounded-[4px] transition-colors duration-150 cursor-pointer"
                >
                  {isSubmitting ? 'Slanje upita...' : 'Pošalji upit'}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Map + Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] overflow-hidden shadow-[0_1px_3px_rgba(61,43,31,0.05)]">
              <div className="aspect-[16/10] w-full bg-[#EFE7D8] border-b border-[#E8DFD0]">
                <iframe
                  title="Mapa lokacije Restorana Agape, Kosmajska 21, Mladenovac"
                  src={CONTACT.mapsEmbedUrl}
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B88A3E] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <div className="text-[14px] text-[#6B5B4E]">Adresa</div>
                    <div className="text-[16px] font-medium text-[#3D2B1F]">{CONTACT.address}</div>
                    <a
                      href={CONTACT.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-1 text-[14px] font-medium text-[#4A5D45] hover:text-[#3D2B1F] underline underline-offset-2"
                    >
                      <span>Otvori u Google mapama</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#E8DFD0] pt-4 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#B88A3E] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div className="space-y-2 w-full">
                    <div>
                      <div className="text-[14px] text-[#6B5B4E]">Restoran i proslave u sali</div>
                      <a
                        href={CONTACT.phoneRestaurantHref}
                        className="text-[18px] font-semibold text-[#3D2B1F] hover:text-[#B88A3E] tabular-nums"
                      >
                        {CONTACT.phoneRestaurant}
                      </a>
                    </div>
                    <div>
                      <div className="text-[14px] text-[#6B5B4E]">Ketering i slatki sto (poziv i Viber)</div>
                      <a
                        href={CONTACT.phoneCateringHref}
                        className="text-[18px] font-semibold text-[#3D2B1F] hover:text-[#B88A3E] tabular-nums"
                      >
                        {CONTACT.phoneCatering}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#E8DFD0] pt-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B88A3E] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <div className="text-[14px] text-[#6B5B4E]">Radno vreme</div>
                    <div className="text-[16px] font-medium text-[#3D2B1F]">{CONTACT.hours}</div>
                  </div>
                </div>

                <div className="border-t border-[#E8DFD0] pt-4 flex items-center gap-4 text-[15px] font-medium">
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E]/50 underline-offset-4"
                  >
                    Instagram ({CONTACT.instagramHandle})
                  </a>
                  <span className="text-[#B88A3E]" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E]/50 underline-offset-4"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
