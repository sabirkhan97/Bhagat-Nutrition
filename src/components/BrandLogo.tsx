import { useTheme } from '../context/ThemeContext';
import site from '../data/site.json';

export function BrandLogo({ className = '', alt = 'Bhagat Nutrition' }: { className?: string; alt?: string }) {
  const { resolvedTheme } = useTheme();
  const src = resolvedTheme === 'dark' ? site.logoDark : site.logoLight;
  return <img className={className} src={src} alt={alt} />;
}
