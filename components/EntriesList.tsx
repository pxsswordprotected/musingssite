import type { DiaryEntry } from '@/lib/types';
import EntryCard from './EntryCard';

interface EntriesListProps {
  entries: DiaryEntry[];
}

export default function EntriesList({ entries }: EntriesListProps) {
  if (!entries || entries.length === 0) {
    return <p>No entries yet.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {entries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} />
      ))}
    </div>
  );
}
