import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { getVersion } from '@tauri-apps/api/app';
import { t, detectLocale } from '../i18n/translations';
import type { Locale } from '../i18n/translations';

export default function AboutWindow() {
  const [locale, setLocale] = useState<Locale>('en');
  const [version, setVersion] = useState('');

  useEffect(() => {
    invoke<{ locale?: string }>('get_config')
      .then((config) => {
        setLocale((config.locale || detectLocale()) as Locale);
      })
      .catch(() => setLocale(detectLocale()));
    getVersion().then(setVersion).catch(() => setVersion('1.0.6'));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen select-none bg-bg">
      <img src="/about-icon.png" alt="FavoriteDir" className="w-16 h-16 mb-4" />
      <h1 className="text-xl font-bold text-text">FavoriteDir</h1>
      <p className="text-sm text-text-secondary mt-0.5 mb-5">v{version}</p>
      <p className="text-sm text-text-secondary text-center px-8 whitespace-pre-line leading-relaxed">
        {t(locale, 'aboutDesc')}
      </p>
    </div>
  );
}
