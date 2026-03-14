import { useEffect, useMemo, useState } from 'react';
import { AvatarCanvas } from './components/AvatarCanvas';
import { CharacterSwitcher } from './components/CharacterSwitcher';
import { CommandPanel } from './components/CommandPanel';
import { StatusBadge } from './components/StatusBadge';
import { useAppStore } from './store/useAppStore';
import type { AvatarState } from '../../shared/types';

const getStateFromActivity = (running: boolean, hasOutput: boolean, focused: boolean, lastActiveMs: number): AvatarState => {
  if (focused) return 'listening';
  if (running && hasOutput) return 'talking';
  if (running) return 'thinking';
  if (lastActiveMs > 30000) return 'sleeping';
  return 'idle';
};

export const App = () => {
  const store = useAppStore();
  const [running, setRunning] = useState(false);
  const selectedCharacter = useMemo(() => store.models.find((m) => m.id === store.selectedCharacterId) ?? store.models[0], [store.models, store.selectedCharacterId]);

  useEffect(() => {
    void (async () => {
      const [models, settings, health] = await Promise.all([window.openpal.getModels(), window.openpal.getSettings(), window.openpal.checkProviders()]);
      store.setState({ models, selectedCharacterId: settings.selectedCharacterId ?? models[0]?.id, provider: settings.lastProvider, repoPath: settings.lastRepoPath, isPanelOpen: settings.panelOpen, providerHealth: health });
    })();

    const offOutput = window.openpal.onOutput(({ chunk, stream }) => {
      store.appendOutput(chunk);
      store.setState({ avatarState: stream === 'stderr' ? 'error' : 'talking' });
    });
    const offExit = window.openpal.onExit(({ code }) => {
      setRunning(false);
      store.setState({ avatarState: code === 0 ? 'idle' : 'error' });
    });
    return () => {
      offOutput();
      offExit();
    };
  }, []);

  useEffect(() => {
    const handle = setInterval(() => {
      const next = getStateFromActivity(running, Boolean(store.output.trim()), document.activeElement?.tagName === 'TEXTAREA', Date.now() - store.lastActivityAt);
      if (store.avatarState !== 'error') store.setState({ avatarState: next });
    }, 800);
    return () => clearInterval(handle);
  }, [running, store.output, store.lastActivityAt, store.avatarState]);

  const syncSettings = (next: Partial<{ selectedCharacterId: string; provider: 'claude-code' | 'openclaw'; repoPath: string; isPanelOpen: boolean }>) => {
    store.setState(next as any);
    void window.openpal.setSettings({
      selectedCharacterId: next.selectedCharacterId ?? store.selectedCharacterId,
      lastProvider: next.provider ?? store.provider,
      lastRepoPath: next.repoPath ?? store.repoPath,
      panelOpen: next.isPanelOpen ?? store.isPanelOpen
    });
  };

  return (
    <div className="flex min-h-screen items-end justify-end p-4 text-white">
      <div className="flex items-end gap-3">
        {store.isPanelOpen && (
          <div className="space-y-2">
            <CommandPanel
              provider={store.provider}
              repoPath={store.repoPath}
              prompt={store.prompt}
              output={store.output}
              running={running}
              onChange={(next) => store.setState(next as any)}
              onRun={() => {
                setRunning(true);
                store.setState({ avatarState: 'thinking', output: '' });
                void window.openpal.startCommand({ provider: store.provider, prompt: store.prompt, repoPath: store.repoPath || undefined });
              }}
              onStop={() => {
                void window.openpal.stopCommand();
                setRunning(false);
                store.setState({ avatarState: 'idle' });
              }}
              onTest={() =>
                void window.openpal.checkProviders().then((health) => {
                  const lines = health.map((h) => `${h.provider}: ${h.installed ? 'ok' : 'missing'} (${h.detail})`).join('\n');
                  store.setState({ output: `Provider health:\n${lines}\n\n${store.output}` });
                })
              }
            />
            <CharacterSwitcher models={store.models} selected={store.selectedCharacterId} onSelect={(id) => syncSettings({ selectedCharacterId: id })} />
          </div>
        )}
        <button
          className="relative h-40 w-40 overflow-hidden rounded-full border border-white/20 bg-black/10 shadow-xl backdrop-blur"
          onClick={() => {
            const nextOpen = !store.isPanelOpen;
            syncSettings({ isPanelOpen: nextOpen });
            void window.openpal.setClickThrough(!nextOpen);
          }}
        >
          <AvatarCanvas entry={selectedCharacter} state={store.avatarState} />
          <div className="absolute left-2 top-2 flex items-center gap-1">
            <StatusBadge state={store.avatarState} />
          </div>
        </button>
      </div>
    </div>
  );
};
