import { useEffect, useState, type CSSProperties } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'auto' | 'low';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  style,
  objectPosition = 'center center',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#EFE7D8] text-[#6B5B4E] flex flex-col items-center justify-center p-6 text-center"
      >
        <Utensils className="w-6 h-6 text-[#B88A3E] mb-2" strokeWidth={1.4} />
        <span className="font-serif text-sm text-[#3D2B1F] max-w-[26ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={{ objectPosition, ...style }}
    />
  );
}
