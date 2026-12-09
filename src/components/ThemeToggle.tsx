import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { preference, setPreference } = useTheme();
  const next = preference === 'system' ? 'dark' : preference === 'dark' ? 'light' : 'system';
  const Icon = preference === 'system' ? Monitor : preference === 'dark' ? Moon : Sun;
  return (
    <button className="icon-button theme-toggle" aria-label={`Theme: ${preference}. Click to switch to ${next}`} title={`Theme: ${preference}`} onClick={() => setPreference(next)}>
      <Icon size={18} strokeWidth={1.8} />
      <span className="theme-toggle-label">{preference}</span>
    </button>
  );
}
