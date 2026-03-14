import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { ipcChannels } from '../../shared/ipc';
import type { CommandRunRequest } from '../../shared/types';
import { scanModels } from '../services/modelRegistry/scanModels';
import { processRunner } from '../services/processRunner';
import { settingsStore } from '../services/settings/settingsStore';
import { activitySource } from '../services/activity/ActivitySource';

export const registerHandlers = (window: BrowserWindow) => {
  ipcMain.handle(ipcChannels.modelsList, async () => {
    const modelsDir = path.join(app.getAppPath(), 'assets', 'models');
    const result = scanModels(modelsDir);
    result.warnings.forEach((w) => console.warn(`[modelRegistry] ${w}`));
    return result.entries;
  });

  ipcMain.handle(ipcChannels.settingsGet, async () => settingsStore.get());
  ipcMain.handle(ipcChannels.settingsSet, async (_event, next: Record<string, unknown>) => settingsStore.set(next));

  ipcMain.handle(ipcChannels.commandStart, async (_event, request: CommandRunRequest) => {
    processRunner.run(request.provider, request.prompt, request.repoPath, {
      onStdout: (chunk) => {
        window.webContents.send(ipcChannels.commandOutput, { stream: 'stdout', chunk });
      },
      onStderr: (chunk) => {
        window.webContents.send(ipcChannels.commandOutput, { stream: 'stderr', chunk });
      },
      onExit: (code, signal) => {
        window.webContents.send(ipcChannels.commandExit, { code, signal });
      }
    });
  });

  ipcMain.handle(ipcChannels.commandStop, async () => processRunner.stop());
  ipcMain.handle(ipcChannels.providerHealth, async () => processRunner.health());
  ipcMain.handle(ipcChannels.activitySet, async (_e, active: boolean) => activitySource.setManualActive(active));
  ipcMain.handle(ipcChannels.setClickThrough, async (_e, enabled: boolean) => {
    window.setIgnoreMouseEvents(enabled, { forward: true });
  });
};
