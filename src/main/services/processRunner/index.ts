import type { ChildProcessWithoutNullStreams } from 'node:child_process';
import type { ProviderId } from '../../../shared/types';
import { ClaudeCodeProvider } from './ClaudeCodeProvider';
import { OpenClawProvider } from './OpenClawProvider';

const providers = {
  'claude-code': new ClaudeCodeProvider(),
  openclaw: new OpenClawProvider()
};

let running: ChildProcessWithoutNullStreams | null = null;

export const processRunner = {
  getProvider: (id: ProviderId) => providers[id],
  stop: () => {
    if (running && !running.killed) running.kill('SIGTERM');
    running = null;
  },
  run: (id: ProviderId, prompt: string, repoPath: string | undefined, handlers: {
    onStdout: (chunk: string) => void;
    onStderr: (chunk: string) => void;
    onExit: (code: number | null, signal: NodeJS.Signals | null) => void;
  }) => {
    processRunner.stop();
    running = providers[id].run(prompt, repoPath, handlers.onStdout, handlers.onStderr, (code, signal) => {
      running = null;
      handlers.onExit(code, signal);
    });
  },
  health: async () => Promise.all(Object.values(providers).map(async (p) => ({ provider: p.id, ...(await p.validateInstalled()) })))
};
