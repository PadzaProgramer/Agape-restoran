import { Phone, Send } from 'lucide-react';
import { CONTACT, type RoutePath } from '../data/agapeData';

interface MobileStickyBarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function MobileStickyBar({ currentPath, onNavigate }: MobileStickyBarProps) {
  if (currentPath === '/hvala') {
    return null;
  }

  const handleInquiryScroll = () => {
    const el = document.getElementById('upit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/', 'upit');
    }
  };

  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FDFBF7]/98 border-t border-[#E5DBC9] px-3 py-2"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={CONTACT.phoneRestaurantHref}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-3 text-[15px] font-semibold text-[#3D2B1F] bg-transparent border border-[#3D2B1F] rounded-[4px] active:bg-[#3D2B1F]/5 whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          <span>Pozovi</span>
        </a>
        <button
          type="button"
          onClick={handleInquiryScroll}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-3 text-[15px] font-semibold text-white bg-[#B88A3E] active:bg-[#9C7331] rounded-[4px] whitespace-nowrap cursor-pointer"
        >
          <Send className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          <span>Pošalji upit</span>
        </button>
      </div>
    </div>
  );
}
