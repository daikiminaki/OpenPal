import type { AppSettings, CharacterEntry, CommandRunRequest, ProviderHealth } from './types';

export const ipcChannels = {
  modelsList: 'models:list',
  settingsGet: 'settings:get',
  settingsSet: 'settings:set',
  commandStart: 'command:start',
  commandStop: 'command:stop',
  commandOutput: 'command:output',
  commandExit: 'command:exit',
  providerHealth: 'provider:health',
  activitySet: 'activity:set',
  setClickThrough: 'window:click-through'
} as const;

export interface OutputEventPayload {
  stream: 'stdout' | 'stderr';
  chunk: string;
}

export interface ExitEventPayload {
  code: number | null;
  signal: NodeJS.Signals | null;
}

export interface BridgeApi {
  getModels: () => Promise<CharacterEntry[]>;
  getSettings: () => Promise<AppSettings>;
  setSettings: (next: Partial<AppSettings>) => Promise<AppSettings>;
  startCommand: (request: CommandRunRequest) => Promise<void>;
  stopCommand: () => Promise<void>;
  checkProviders: () => Promise<ProviderHealth[]>;
  setManualActivity: (active: boolean) => Promise<void>;
  setClickThrough: (enabled: boolean) => Promise<void>;
  onOutput: (cb: (payload: OutputEventPayload) => void) => () => void;
  onExit: (cb: (payload: ExitEventPayload) => void) => () => void;
}
