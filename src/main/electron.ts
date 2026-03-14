import { app } from 'electron';
import path from 'node:path';
import { createOverlayWindow } from './window';
import { registerHandlers } from './ipc/registerHandlers';

const isDev = Boolean(process.env.VITE_DEV_SERVER_URL);

const boot = async () => {
  const win = createOverlayWindow();
  registerHandlers(win);

  if (isDev && process.env.VITE_DEV_SERVER_URL) {
    await win.loadURL(process.env.VITE_DEV_SERVER_URL);
    win.webContents.openDevTools({ mode: 'detach' });
  } else {
    await win.loadFile(path.join(app.getAppPath(), 'dist/renderer/index.html'));
  }
};

app.whenReady().then(boot);
app.on('window-all-closed', () => app.quit());
