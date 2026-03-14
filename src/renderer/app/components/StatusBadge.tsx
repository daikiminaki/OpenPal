import clsx from 'clsx';
import type { AvatarState } from '../../../shared/types';

const map: Record<AvatarState, string> = {
  idle: 'bg-slate-500',
  listening: 'bg-cyan-500',
  thinking: 'bg-amber-500',
  talking: 'bg-emerald-500',
  error: 'bg-rose-500',
  sleeping: 'bg-violet-500'
};

export const StatusBadge = ({ state }: { state: AvatarState }) => (
  <span className={clsx('rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase text-white', map[state])}>{state}</span>
);
