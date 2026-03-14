import { BrowserWindow, screen } from 'electron';
import path from 'node:path';

export const createOverlayWindow = () => {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  const startX = width - 420;
  const startY = height - 280;

  const win = new BrowserWindow({
    width: 380,
    height: 240,
    x: startX,
    y: startY,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    hasShadow: false,
    skipTaskbar: true,
    resizable: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setBackgroundColor('#00000000');

  return win;
};
