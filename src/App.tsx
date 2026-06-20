import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { invoke } from '@tauri-apps/api/core';
import MainWindow from './components/MainWindow';
import SettingsModal from './components/SettingsModal';
import { useFavorites } from './hooks/useFavorites';
import { useConfig } from './hooks/useConfig';
import { useTheme } from './hooks/useTheme';
import { I18nContext } from './i18n/I18nContext';
import { detectLocale, t } from './i18n/translations';
import type { Locale } from './i18n/translations';

export default function App() {
  const [showSettings, setShowSettings] = useState(false);
  const { items, addFavorite, removeFavorite, updateFavorite, reorderItems, openPath, checkExists, refresh } = useFavorites();
  const { config, setConfig, loading: configLoading } = useConfig();
  useTheme(config.theme);
  const [locale, setLocaleState] = useState<Locale>(() => {
    // Initialize locale synchronously from detectLocale to avoid flash of wrong language
    return detectLocale();
  });
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    if (configLoading) return;
    initialized.current = true;
    const l = (config?.locale && (config.locale as Locale)) || detectLocale();
    setLocaleState(l);
    if (!config?.locale) {
      setConfig({ locale: l });
    }
  }, [config?.locale, configLoading, setConfig]);

  const translate = useCallback((key: string, params?: Record<string, string | number>) => {
    return t(locale, key, params);
  }, [locale]);

  // Sync html lang and title when locale changes
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = translate('title');
  }, [locale, translate]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    setConfig({ locale: newLocale });
  }, [setConfig]);

  const handleClose = useCallback(async () => {
    try {
      await invoke('hide_main_show_float');
    } catch (e) {
      console.error('Failed to switch window:', e);
    }
  }, []);

  const i18nValue = useMemo(() => ({
    locale,
    t: translate,
    setLocale,
  }), [locale, translate, setLocale]);

  return (
    <I18nContext.Provider value={i18nValue}>
      <div className="h-full w-full flex flex-col">
        <MainWindow
          items={items}
          onAdd={addFavorite}
          onRemove={removeFavorite}
          onUpdate={updateFavorite}
          onReorder={reorderItems}
          onOpen={openPath}
          checkExists={checkExists}
          onClose={handleClose}
          onOpenSettings={() => setShowSettings(true)}
        />
        <SettingsModal
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
          config={config}
          onSave={setConfig}
          onImport={refresh}
        />
      </div>
    </I18nContext.Provider>
  );
}
