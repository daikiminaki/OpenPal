import { spawn } from 'node:child_process';
import type { ChildProcessWithoutNullStreams } from 'node:child_process';
import type { ProcessProvider } from './types';

export class OpenClawProvider implements ProcessProvider {
  readonly id = 'openclaw' as const;

  async validateInstalled() {
    return new Promise<{ installed: boolean; detail: string }>((resolve) => {
      const proc = spawn('openclaw', ['--version']);
      proc.on('error', () => resolve({ installed: false, detail: 'openclaw not found in PATH' }));
      proc.on('exit', (code) => resolve({ installed: code === 0, detail: code === 0 ? 'OpenClaw detected' : `openclaw exited ${code}` }));
    });
  }

  buildCommand(prompt: string, repoPath?: string) {
    const args = ['run', '--prompt', prompt];
    if (repoPath) args.push('--repo', repoPath);
    return { command: 'openclaw', args };
  }

  run(prompt: string, repoPath: string | undefined, onStdout: (chunk: string) => void, onStderr: (chunk: string) => void, onExit: (code: number | null, signal: NodeJS.Signals | null) => void): ChildProcessWithoutNullStreams {
    const { command, args } = this.buildCommand(prompt, repoPath);
    const proc = spawn(command, args, { cwd: repoPath || process.cwd(), env: process.env });
    proc.stdout.on('data', (d) => onStdout(String(d)));
    proc.stderr.on('data', (d) => onStderr(String(d)));
    proc.on('exit', onExit);
    return proc;
  }
}
