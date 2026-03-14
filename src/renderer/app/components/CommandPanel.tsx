import type { ProviderId } from '../../../shared/types';
import { OutputPanel } from './OutputPanel';

export interface CommandPanelProps {
  provider: ProviderId;
  repoPath: string;
  prompt: string;
  output: string;
  running: boolean;
  onChange: (next: Partial<{ provider: ProviderId; repoPath: string; prompt: string }>) => void;
  onRun: () => void;
  onStop: () => void;
  onTest: () => void;
}

export const CommandPanel = ({ provider, repoPath, prompt, output, running, onChange, onRun, onStop, onTest }: CommandPanelProps) => (
  <div className="w-[360px] rounded-xl border border-white/20 bg-panel p-3 text-white shadow-2xl backdrop-blur">
    <div className="mb-2 grid gap-2">
      <select value={provider} onChange={(e) => onChange({ provider: e.target.value as ProviderId })} className="rounded bg-slate-800 p-2 text-sm">
        <option value="claude-code">Claude Code</option>
        <option value="openclaw">OpenClaw</option>
      </select>
      <input placeholder="Repo path (optional)" value={repoPath} onChange={(e) => onChange({ repoPath: e.target.value })} className="rounded bg-slate-800 p-2 text-sm" />
      <textarea placeholder="Enter prompt" value={prompt} onFocus={() => window.openpal.setManualActivity(true)} onBlur={() => window.openpal.setManualActivity(false)} onChange={(e) => onChange({ prompt: e.target.value })} className="h-24 rounded bg-slate-800 p-2 text-sm" />
    </div>
    <div className="mb-2 flex gap-2">
      <button className="rounded bg-cyan-500 px-3 py-1 text-xs font-semibold" disabled={running || !prompt.trim()} onClick={onRun}>Run</button>
      <button className="rounded bg-rose-500 px-3 py-1 text-xs font-semibold" disabled={!running} onClick={onStop}>Stop</button>
      <button className="rounded bg-slate-600 px-3 py-1 text-xs font-semibold" onClick={onTest}>Test provider</button>
    </div>
    <OutputPanel output={output} />
  </div>
);
