import {
  UtensilsCrossed,
  Layers,
  Flower2,
  Users,
  Wine,
  Sparkles,
} from 'lucide-react';
import { INCLUDED_ITEMS } from '../data/agapeData';

interface IncludedGridProps {
  heading?: string;
  subheading?: string;
}

function getIcon(icon: (typeof INCLUDED_ITEMS)[number]['icon']) {
  const props = { className: 'w-6 h-6 text-[#B88A3E]', strokeWidth: 1.4 };
  switch (icon) {
    case 'utensils':
      return <UtensilsCrossed {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'flower':
      return <Flower2 {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'wine':
      return <Wine {...props} />;
    case 'check':
      return <Sparkles {...props} />;
  }
}

export function IncludedGrid({
  heading = 'Šta je uključeno',
  subheading = 'Većina keteringa dostavi hranu i ode. Kod nas dobijate kompletnu organizaciju stola od prvog detalja do raspremanja.',
}: IncludedGridProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-[120px] border-t border-[#E5DBC9]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.2] font-semibold text-[#3D2B1F]">
            {heading}
          </h2>
          <p className="mt-3 text-[17px] text-[#6B5B4E] leading-relaxed">{subheading}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {INCLUDED_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-[#FDFBF7] border border-[#E8DFD0] rounded-[8px] p-4 sm:p-6 shadow-[0_1px_3px_rgba(61,43,31,0.05)]"
            >
              <div className="mb-2.5 sm:mb-4">{getIcon(item.icon)}</div>
              <h3 className="font-serif text-[17px] sm:text-[21px] font-semibold text-[#3D2B1F]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] sm:text-[16px] text-[#6B5B4E] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
