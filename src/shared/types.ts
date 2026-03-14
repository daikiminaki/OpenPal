export type AvatarState = 'idle' | 'listening' | 'thinking' | 'talking' | 'error' | 'sleeping';

export type ProviderId = 'claude-code' | 'openclaw';

export interface CharacterMeta {
  id: string;
  displayName: string;
  defaultScale: number;
  defaultPosition: [number, number, number];
  defaultRotation: [number, number, number];
  idleAnimationName?: string;
  thinkingAnimationName?: string;
  talkingAnimationName?: string;
  supportedStates: AvatarState[];
}

export interface CharacterEntry {
  id: string;
  modelPath: string;
  thumbnailPath?: string;
  meta: CharacterMeta;
}

export interface AppSettings {
  selectedCharacterId?: string;
  lastProvider: ProviderId;
  lastRepoPath: string;
  overlayPosition: { x: number; y: number };
  panelOpen: boolean;
}

export interface CommandRunRequest {
  provider: ProviderId;
  prompt: string;
  repoPath?: string;
}

export interface ProviderHealth {
  provider: ProviderId;
  installed: boolean;
  detail: string;
}
