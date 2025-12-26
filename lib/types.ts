export interface DiaryEntry {
  id: string;
  title: string;
  date: string | null;
  tags: string[];
  content: string;
}
