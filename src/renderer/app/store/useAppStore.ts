import { create } from 'zustand';
import type { AvatarState, CharacterEntry, ProviderHealth, ProviderId } from '../../../shared/types';

interface AppState {
  avatarState: AvatarState;
  isPanelOpen: boolean;
  prompt: string;
  repoPath: string;
  provider: ProviderId;
  output: string;
  models: CharacterEntry[];
  selectedCharacterId?: string;
  providerHealth: ProviderHealth[];
  lastActivityAt: number;
  setState: (next: Partial<AppState>) => void;
  appendOutput: (chunk: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  avatarState: 'idle',
  isPanelOpen: false,
  prompt: '',
  repoPath: '',
  provider: 'claude-code',
  output: '',
  models: [],
  providerHealth: [],
  lastActivityAt: Date.now(),
  setState: (next) => set(next),
  appendOutput: (chunk) => set((s) => ({ output: `${s.output}${chunk}`, lastActivityAt: Date.now() }))
}));
