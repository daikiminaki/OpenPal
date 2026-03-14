import type { CharacterEntry } from '../../../shared/types';

export const CharacterSwitcher = ({ models, selected, onSelect }: { models: CharacterEntry[]; selected?: string; onSelect: (id: string) => void }) => (
  <div className="grid grid-cols-2 gap-2">
    {models.map((m) => (
      <button key={m.id} onClick={() => onSelect(m.id)} className={`rounded border p-2 text-left ${selected === m.id ? 'border-cyan-400 bg-cyan-500/20' : 'border-white/20 bg-white/5'}`}>
        <div className="flex items-center gap-2">
          {m.thumbnailPath ? <img src={`file://${m.thumbnailPath}`} className="h-8 w-8 rounded object-cover" /> : <div className="h-8 w-8 rounded bg-white/20" />}
          <div>
            <p className="text-xs font-medium">{m.meta.displayName}</p>
            <p className="text-[10px] text-slate-300">{m.id}</p>
          </div>
        </div>
      </button>
    ))}
  </div>
);
