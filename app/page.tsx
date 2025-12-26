import { getMusings } from '@/lib/arena';
import MusingsScroll from '@/components/MusingsScroll';

export default async function HomePage() {
  const arenaBlocks = await getMusings();

  return (
    <main>
      <MusingsScroll arenaBlocks={arenaBlocks} />
    </main>
  );
}
