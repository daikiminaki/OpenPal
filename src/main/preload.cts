import { contextBridge, ipcRenderer } from 'electron';
import { ipcChannels, type BridgeApi } from '../shared/ipc';

const api: BridgeApi = {
  getModels: () => ipcRenderer.invoke(ipcChannels.modelsList),
  getSettings: () => ipcRenderer.invoke(ipcChannels.settingsGet),
  setSettings: (next) => ipcRenderer.invoke(ipcChannels.settingsSet, next),
  startCommand: (request) => ipcRenderer.invoke(ipcChannels.commandStart, request),
  stopCommand: () => ipcRenderer.invoke(ipcChannels.commandStop),
  checkProviders: () => ipcRenderer.invoke(ipcChannels.providerHealth),
  setManualActivity: (active) => ipcRenderer.invoke(ipcChannels.activitySet, active),
  setClickThrough: (enabled) => ipcRenderer.invoke(ipcChannels.setClickThrough, enabled),
  onOutput: (cb) => {
    const listener = (_event: unknown, payload: Parameters<typeof cb>[0]) => cb(payload);
    ipcRenderer.on(ipcChannels.commandOutput, listener);
    return () => ipcRenderer.removeListener(ipcChannels.commandOutput, listener);
  },
  onExit: (cb) => {
    const listener = (_event: unknown, payload: Parameters<typeof cb>[0]) => cb(payload);
    ipcRenderer.on(ipcChannels.commandExit, listener);
    return () => ipcRenderer.removeListener(ipcChannels.commandExit, listener);
  }
};

contextBridge.exposeInMainWorld('openpal', api);
