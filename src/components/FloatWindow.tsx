import { useCallback, useEffect, useRef } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { getCurrentWebviewWindow } from '@tauri-apps/api/webviewWindow';
import { useConfig } from '../hooks/useConfig';
import { useTheme } from '../hooks/useTheme';
import AnimalIcon from './AnimalIcon';

export default function FloatWindow() {
  const { config, reload } = useConfig();
  useTheme(config.theme);
  const dragStateRef = useRef<{
    mouseX: number;
    mouseY: number;
    winX: number;
    winY: number;
  } | null>(null);
  const hasDraggedRef = useRef(false);

  // Override body background so only the clipped circle shows
  useEffect(() => {
    document.body.style.background = 'transparent';
  }, []);

  // Reload config from Rust whenever the float window gains focus
  // (the main window may have changed the config while float was hidden)
  useEffect(() => {
    const appWindow = getCurrentWebviewWindow();
    let unlisten: (() => void) | undefined;
    appWindow.onFocusChanged(({ payload: focused }) => {
      if (focused) reload();
    }).then((fn) => { unlisten = fn; });
    return () => unlisten?.();
  }, [reload]);

  const handleMouseDown = useCallback(async (e: React.MouseEvent) => {
    if (e.button !== 0) return;

    const startMouseX = e.screenX;
    const startMouseY = e.screenY;
    hasDraggedRef.current = false;

    try {
      const pos = await invoke<{ x: number; y: number }>('get_float_position');
      dragStateRef.current = {
        mouseX: startMouseX,
        mouseY: startMouseY,
        winX: pos.x,
        winY: pos.y,
      };

      const handleMouseMove = (ev: MouseEvent) => {
        if (!dragStateRef.current) return;

        const dx = ev.screenX - dragStateRef.current.mouseX;
        const dy = ev.screenY - dragStateRef.current.mouseY;

        if (!hasDraggedRef.current && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
          hasDraggedRef.current = true;
        }

        if (hasDraggedRef.current) {
          const newX = dragStateRef.current.winX + dx;
          const newY = dragStateRef.current.winY + dy;
          invoke('set_float_position', { x: newX, y: newY }).catch(console.error);
        }
      };

      const handleMouseUp = async () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);

        const didDrag = hasDraggedRef.current;
        dragStateRef.current = null;

        if (didDrag) {
          await invoke('save_float_position').catch(console.error);
        } else {
          await invoke('show_main_hide_float').catch(console.error);
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } catch (err) {
      console.error('Failed to start drag:', err);
    }
  }, []);

  return (
    <div
      className="w-full h-full flex items-center justify-center select-none"
      onMouseDown={handleMouseDown}
    >
      <AnimalIcon animal={config.animal} size={76} />
    </div>
  );
}
