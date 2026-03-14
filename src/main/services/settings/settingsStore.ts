import Store from 'electron-store';
import type { AppSettings } from '../../../shared/types';

const defaults: AppSettings = {
  lastProvider: 'claude-code',
  lastRepoPath: '',
  overlayPosition: { x: 0, y: 0 },
  panelOpen: false
};

const store = new Store<AppSettings>({ name: 'openpal-settings', defaults });

export const settingsStore = {
  get: (): AppSettings => ({ ...defaults, ...store.store }),
  set: (next: Partial<AppSettings>): AppSettings => {
    store.set(next);
    return { ...defaults, ...store.store };
  }
};
