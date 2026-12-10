
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'bhagat-theme';

function getDeviceTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === 'light' || saved === 'dark') {
      return saved;
    }

    // Remove old System preference from previous version.
    if (saved === 'system') {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Continue with device preference.
  }

  return getDeviceTheme();
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const applyTheme = (nextTheme: Theme) => {
      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.style.colorScheme = nextTheme;
    };

    applyTheme(theme);

    const media = window.matchMedia(
      '(prefers-color-scheme: dark)'
    );

    const handleDeviceTheme = (event: MediaQueryListEvent) => {
      let hasManualPreference = false;

      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        hasManualPreference =
          saved === 'light' || saved === 'dark';
      } catch {
        // Treat unavailable storage as no manual preference.
      }

      if (!hasManualPreference) {
        const deviceTheme = event.matches ? 'dark' : 'light';
        setTheme(deviceTheme);
        applyTheme(deviceTheme);
      }
    };

    media.addEventListener('change', handleDeviceTheme);

    return () => {
      media.removeEventListener('change', handleDeviceTheme);
    };
  }, [theme]);

  const changeTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Theme still updates for this session.
    }

    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
  };

  return (
    <div
      className="theme-toggle theme-toggle-two"
      role="group"
      aria-label="Choose light or dark appearance"
    >
      <button
        type="button"
        className={`theme-toggle-option ${
          theme === 'light' ? 'active' : ''
        }`}
        onClick={() => changeTheme('light')}
        aria-label="Switch to light mode"
        aria-pressed={theme === 'light'}
        title="Light Mode"
      >
        <Sun size={17} />
      </button>

      <button
        type="button"
        className={`theme-toggle-option ${
          theme === 'dark' ? 'active' : ''
        }`}
        onClick={() => changeTheme('dark')}
        aria-label="Switch to dark mode"
        aria-pressed={theme === 'dark'}
        title="Dark Mode"
      >
        <Moon size={17} />
      </button>
    </div>
  );
}
