import { useEffect } from 'react';
import type { Theme } from '../types';

export function useTheme(theme?: Theme) {
  useEffect(() => {
    const resolved = theme ?? 'system';
    const apply = () => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = resolved === 'dark' || (resolved === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', isDark);
    };
    apply();
    if (resolved !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);
}
