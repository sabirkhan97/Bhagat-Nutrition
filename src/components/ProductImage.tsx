import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  hoverSrc?: string;
  className?: string;
  contain?: boolean;
}

export function ProductImage({ src, alt, hoverSrc, className = '', contain = true }: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [hover, setHover] = useState(false);
  const visibleSrc = hover && hoverSrc && !failed ? hoverSrc : src;

  return (
    <div className={`product-image-wrap ${className}`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {!loaded && !failed && <div className="image-skeleton" />}
      {failed ? (
        <div className="product-image-fallback"><Package size={34} /><span>BHAGAT<br />NUTRITION</span></div>
      ) : (
        <img
          src={visibleSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${contain ? 'object-contain' : 'object-cover'} ${loaded ? 'is-loaded' : ''}`}
        />
      )}
    </div>
  );
}
