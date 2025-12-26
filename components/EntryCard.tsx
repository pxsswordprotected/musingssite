import type { DiaryEntry } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface EntryCardProps {
  entry: DiaryEntry;
}

export default function EntryCard({ entry }: EntryCardProps) {
  return (
    <>
      {entry.content}
      <br />
      <br />
      <br />
    </>
  );
}
