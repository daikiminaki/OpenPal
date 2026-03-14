import type { ChildProcessWithoutNullStreams } from 'node:child_process';
import type { ProviderId } from '../../../shared/types';

export interface ProcessProvider {
  id: ProviderId;
  validateInstalled(): Promise<{ installed: boolean; detail: string }>;
  buildCommand(prompt: string, repoPath?: string): { command: string; args: string[] };
  run(
    prompt: string,
    repoPath: string | undefined,
    onStdout: (chunk: string) => void,
    onStderr: (chunk: string) => void,
    onExit: (code: number | null, signal: NodeJS.Signals | null) => void
  ): ChildProcessWithoutNullStreams;
}
