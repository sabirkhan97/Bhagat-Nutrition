import site from '../data/site.json';
import './BrandLogo.css';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export function BrandLogo({
  className = '',
  alt = 'Bhagat Nutrition',
}: BrandLogoProps) {
  return (
    <span className={`brand-logo-wrapper ${className}`}>
      {/* Light mode: dark/black text logo */}
      <img
        src={site.logoLight}
        alt={alt}
        className="brand-logo-image brand-logo-light"
        loading="eager"
        decoding="async"
      />

      {/* Dark mode: white text logo */}
      <img
        src={site.logoDark}
        alt={alt}
        className="brand-logo-image brand-logo-dark"
        loading="eager"
        decoding="async"
      />
    </span>
  );
}