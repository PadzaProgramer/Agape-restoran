import { asset } from '../data/agapeData';

interface AgapeLogoProps {
  className?: string;
  alt?: string;
}

export function AgapeLogo({
  className = 'h-12 w-auto',
  alt = 'АГАПЕ Ресторан & Кафе',
}: AgapeLogoProps) {
  return (
    <img
      src={asset("/assets/agape-logo.png")}
      alt={alt}
      width={1004}
      height={680}
      decoding="async"
      className={`block object-contain select-none ${className}`}
    />
  );
}
