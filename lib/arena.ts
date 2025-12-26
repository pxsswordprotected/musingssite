"use server";

// Are.na API types
interface ArenaBlock {
  id: number;
  class: "Text" | "Image" | "Link" | "Media" | "Attachment";
  title: string | null;
  content: string | null;
  description: string | null;
  image: {
    thumb?: { url: string };
    display?: { url: string };
    original?: { url: string };
  } | null;
  created_at: string;
  updated_at: string;
  source?: {
    url?: string;
  };
}

interface ArenaChannelResponse {
  id: number;
  title: string;
  slug: string;
  contents: ArenaBlock[];
  length: number;
}

const ARENA_CHANNEL_SLUG = "musings-uj2zycbpyi8";
const ARENA_API_BASE = "https://api.are.na/v2";

export async function getMusings(): Promise<ArenaBlock[]> {
  try {
    // Fetch first page to determine total
    const initialResponse = await fetch(
      `${ARENA_API_BASE}/channels/${ARENA_CHANNEL_SLUG}?per=100&page=1`,
      {
        // Add cache revalidation for development
        next: { revalidate: 60 }, // Revalidate every 60 seconds
      },
    );

    if (!initialResponse.ok) {
      throw new Error(
        `Are.na API error: ${initialResponse.status} ${initialResponse.statusText}`,
      );
    }

    const data: ArenaChannelResponse = await initialResponse.json();

    if (!data.contents || data.contents.length === 0) {
      console.warn("Are.na channel is empty");
      return [];
    }

    let allBlocks = data.contents;

    // Calculate if we need more pages
    const totalBlocks = data.length;
    const totalPages = Math.ceil(totalBlocks / 100);

    // Fetch remaining pages if necessary
    if (totalPages > 1) {
      const pagePromises = [];
      for (let page = 2; page <= totalPages; page++) {
        pagePromises.push(
          fetch(
            `${ARENA_API_BASE}/channels/${ARENA_CHANNEL_SLUG}?per=100&page=${page}`,
            {
              next: { revalidate: 60 },
            },
          ).then((res) => res.json()),
        );
      }

      const additionalPages = await Promise.all(pagePromises);
      additionalPages.forEach((pageData) => {
        allBlocks = [...allBlocks, ...pageData.contents];
      });
    }

    // Sort by created_at descending (newest first)
    return allBlocks.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  } catch (error) {
    console.error("Error fetching from Are.na:", error);
    throw new Error("Failed to fetch musings from Are.na");
  }
}
