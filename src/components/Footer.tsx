import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { AgapeLogo } from './AgapeLogo';
import { CONTACT, type RoutePath, toHref } from '../data/agapeData';
import { ZnakPozadina } from './ZnakPozadina';

interface FooterProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#EFE7D8] border-t border-[#E5DBC9] text-[#3D2B1F] pb-24 md:pb-12 pt-14 md:pt-16">
      <ZnakPozadina polozaj="desno-gore" velicina="w-[300px] lg:w-[420px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DED3BE]">
          {/* Brand & Identity */}
          <div className="md:col-span-4 space-y-4">
            <a
              href={toHref("/")}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="Restoran Agape — Početna"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <AgapeLogo className="h-[74px] sm:h-[82px] w-auto shrink-0" />
            </a>
            <p className="text-[15px] text-[#6B5B4E] leading-relaxed max-w-sm">
              Proslave u restoranu i bašti, kompletan ketering sa postavkom, posna trpeza i slatki
              sto u Mladenovcu i okolini.
            </p>
            <div className="flex items-center gap-5 pt-1 text-[15px] font-medium">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E]/50 underline-offset-4 transition-colors"
              >
                Instagram
              </a>
              <span className="text-[#B88A3E]" aria-hidden="true">
                ·
              </span>
              <a
                href={CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E]/50 underline-offset-4 transition-colors"
              >
                Facebook
              </a>
              <span className="text-[#B88A3E]" aria-hidden="true">
                ·
              </span>
              <a
                href={CONTACT.trckoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3D2B1F] hover:text-[#B88A3E] underline decoration-[#B88A3E]/50 underline-offset-4 transition-colors"
              >
                Trčko dostava
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#3D2B1F]">Stranice</h3>
            <ul className="space-y-2.5 text-[15px] text-[#6B5B4E]">
              <li>
                <a
                  href={toHref("/")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-[#3D2B1F] transition-colors"
                >
                  Početna
                </a>
              </li>
              <li>
                <a
                  href={toHref("/ketering-mladenovac")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/ketering-mladenovac');
                  }}
                  className="hover:text-[#3D2B1F] transition-colors"
                >
                  Ketering u Mladenovcu
                </a>
              </li>
              <li>
                <a
                  href={toHref("/proslave")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/proslave');
                  }}
                  className="hover:text-[#3D2B1F] transition-colors"
                >
                  Proslave u restoranu
                </a>
              </li>
              <li>
                <a
                  href={toHref("/slatki-sto")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/slatki-sto');
                  }}
                  className="hover:text-[#3D2B1F] transition-colors"
                >
                  Slatki sto
                </a>
              </li>
              <li>
                <a
                  href={toHref("/#galerija")}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'galerija');
                  }}
                  className="hover:text-[#3D2B1F] transition-colors"
                >
                  Galerija događaja
                </a>
              </li>
            </ul>
          </div>

          {/* NAP (Consistent Name, Address, Phone for Local SEO) */}
          <div className="md:col-span-5 space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#3D2B1F]">Kontakt i lokacija</h3>
            <ul className="space-y-2.5 text-[15px] text-[#6B5B4E]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B88A3E] mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <span className="text-[#3D2B1F] font-medium">{CONTACT.address}</span>{' '}
                  <a
                    href={CONTACT.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#4A5D45] hover:text-[#3D2B1F] underline underline-offset-2 ml-1"
                  >
                    <span>Mapa</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B88A3E] mt-1 shrink-0" strokeWidth={1.5} />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href={CONTACT.phoneRestaurantHref}
                    className="text-[#3D2B1F] font-medium hover:text-[#B88A3E] tabular-nums"
                  >
                    Proslave u sali: {CONTACT.phoneRestaurant}
                  </a>
                  <a
                    href={CONTACT.phoneCateringHref}
                    className="text-[#3D2B1F] font-medium hover:text-[#B88A3E] tabular-nums"
                  >
                    Ketering: {CONTACT.phoneCatering}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B88A3E] mt-1 shrink-0" strokeWidth={1.5} />
                <span>Radno vreme: {CONTACT.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#6B5B4E]">
          <p>
            © {new Date().getFullYear()} {CONTACT.brandName} · {CONTACT.address}
          </p>
          <p>
            Ugostiteljska radnja Agape, Mladenovac · Sva prava zadržana
          </p>
        </div>
      </div>
    </footer>
  );
}
