import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { AgapeLogo } from './AgapeLogo';
import { CONTACT, type RoutePath,
  toHref,
} from '../data/agapeData';

interface HeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; path: RoutePath; isContact?: boolean }> = [
  { label: 'Početna', path: '/' },
  { label: 'Jelovnik', path: '/jelovnik' },
  { label: 'Ketering', path: '/ketering-mladenovac' },
  { label: 'Proslave', path: '/proslave' },
  { label: 'Slatki sto', path: '/slatki-sto' },
  { label: 'Kontakt', path: '/', isContact: true },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMenuOpen(false);
    if (item.isContact) {
      if (currentPath === '/hvala') {
        onNavigate('/', 'upit');
      } else {
        const el = document.getElementById('upit');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          onNavigate('/', 'upit');
        }
      }
      return;
    }
    onNavigate(item.path);
  };

  const handleCtaClick = () => {
    setMenuOpen(false);
    if (currentPath === '/hvala') {
      onNavigate('/', 'upit');
      return;
    }
    const el = document.getElementById('upit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/', 'upit');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F1E6]/95 backdrop-blur-sm border-b border-[#E5DBC9]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-[74px] flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Official Restoran Agape Logo */}
        <a
          href={toHref("/")}
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('/');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 group transition-opacity hover:opacity-85"
          aria-label="Restoran Agape — Početna"
        >
          <AgapeLogo className="h-11 sm:h-12 md:h-[56px] w-auto shrink-0" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Glavna navigacija" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = !item.isContact && currentPath === item.path;
            return (
              <a
                key={item.label}
                href={item.isContact ? '#upit' : toHref(item.path)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[15px] font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  isActive
                    ? 'text-[#3D2B1F] border-[#B88A3E]'
                    : 'text-[#6B5B4E] border-transparent hover:text-[#3D2B1F] hover:border-[#B88A3E]/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (Desktop) & Hamburger (Mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[15px] font-semibold text-white bg-[#B88A3E] hover:bg-[#9C7331] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Zatraži ponudu
          </button>

          <a
            href={toHref('/jelovnik')}
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigate('/jelovnik');
            }}
            aria-current={currentPath === '/jelovnik' ? 'page' : undefined}
            className={`md:hidden inline-flex items-center justify-center min-h-[40px] px-3.5 mr-1 text-[15px] font-semibold rounded-[4px] border whitespace-nowrap transition-colors ${
              currentPath === '/jelovnik'
                ? 'text-[#FDFBF7] bg-[#3D2B1F] border-[#3D2B1F]'
                : 'text-[#3D2B1F] border-[#3D2B1F] active:bg-[#3D2B1F]/5'
            }`}
          >
            Jelovnik
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Zatvori meni' : 'Otvori meni'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#3D2B1F] hover:text-[#B88A3E] rounded-[4px] transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-[#FDFBF7] border-b border-[#E5DBC9] px-5 pt-3 pb-6 agape-fade"
        >
          <nav aria-label="Mobilna navigacija" className="flex flex-col divide-y divide-[#E5DBC9]/70">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.isContact && currentPath === item.path;
              return (
                <a
                  key={item.label}
                  href={item.isContact ? '#upit' : toHref(item.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3.5 text-[17px] font-medium flex items-center justify-between ${
                    isActive ? 'text-[#B88A3E] font-semibold' : 'text-[#3D2B1F]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-normal text-[#6B5B4E]">Aktivna strana</span>}
                </a>
              );
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-[#E5DBC9] flex flex-col gap-2.5 text-[15px] text-[#6B5B4E]">
            <a
              href={CONTACT.phoneRestaurantHref}
              className="inline-flex items-center gap-2.5 text-[#3D2B1F] font-medium py-1"
            >
              <Phone className="w-4 h-4 text-[#B88A3E]" strokeWidth={1.5} />
              <span>Restoran: {CONTACT.phoneRestaurant}</span>
            </a>
            <a
              href={CONTACT.phoneCateringHref}
              className="inline-flex items-center gap-2.5 text-[#3D2B1F] font-medium py-1"
            >
              <Phone className="w-4 h-4 text-[#B88A3E]" strokeWidth={1.5} />
              <span>Ketering: {CONTACT.phoneCatering}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
