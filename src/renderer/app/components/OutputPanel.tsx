export const OutputPanel = ({ output }: { output: string }) => (
  <pre className="h-40 overflow-y-auto rounded bg-slate-950/80 p-2 text-xs text-slate-200 whitespace-pre-wrap">
    {output || 'No output yet. Run a prompt to stream logs here.'}
  </pre>
);
