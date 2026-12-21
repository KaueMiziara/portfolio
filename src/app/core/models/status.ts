export type Status = 'Active' | 'Completed' | 'Planning' | 'On-hold' | 'Abandoned' | 'Winner';

const STATUS_COLORS: Record<Status, string> = {
  Active: 'text-rune-blue drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]',
  Completed: 'text-rune-blue',
  Planning: 'text-polished-silver',
  'On-hold': 'text-chainmail',
  Abandoned: 'text-red-400',
  Winner: 'text-yellow-500',
};

/** Other labels (e.g. "Podcast") have no color of their own and inherit the card's. */
export function statusColor(status: string): string {
  return STATUS_COLORS[status as Status] ?? '';
}
