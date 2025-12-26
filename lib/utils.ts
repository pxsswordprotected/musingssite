import type { DiaryEntry } from './types';

// Are.na block transformer
export function transformArenaBlock(block: any): DiaryEntry {
  return {
    id: String(block.id), // Are.na IDs are numbers, convert to string
    title: extractTitle(block),
    date: block.created_at, // ISO 8601 format from Are.na
    tags: extractTags(block),
    content: extractBlockContent(block),
  };
}

// Extract title based on block type
function extractTitle(block: any): string {
  // Use title if available
  if (block.title) {
    return block.title;
  }

  // Fallback: Use content preview for Text blocks
  if (block.class === 'Text' && block.content) {
    const firstLine = block.content.split('\n')[0];
    return firstLine.substring(0, 50) + (firstLine.length > 50 ? '...' : '');
  }

  // Fallback: Use description preview
  if (block.description) {
    const firstLine = block.description.split('\n')[0];
    // Remove hashtags from title
    const withoutTags = firstLine.replace(/#[\w-]+/g, '').trim();
    return withoutTags.substring(0, 50) + (withoutTags.length > 50 ? '...' : '');
  }

  // Last resort: Use block type + ID
  return `${block.class} Block #${block.id}`;
}

// Extract tags from description using regex
function extractTags(block: any): string[] {
  const description = block.description || block.title || '';
  const matches = description.match(/#[\w-]+/g) || [];
  return matches.map((tag: string) => tag.slice(1)); // Remove # prefix
}

// Extract content based on block type
function extractBlockContent(block: any): string {
  switch (block.class) {
    case 'Text':
      // Text blocks: use content field, fallback to description
      return block.content || block.description || '';

    case 'Image':
      // Image blocks: use description as caption, or indicate it's an image
      return block.description || `Image: ${block.title || 'Untitled'}`;

    case 'Link':
      // Link blocks: show description + source URL
      const linkUrl = block.source?.url || '';
      const linkDesc = block.description || block.title || '';
      return linkDesc + (linkUrl ? `\n\nLink: ${linkUrl}` : '');

    case 'Media':
      // Media blocks (videos, etc): use description
      return block.description || `Media: ${block.title || 'Untitled'}`;

    case 'Attachment':
      // Attachment blocks: use description
      return block.description || `Attachment: ${block.title || 'Untitled'}`;

    default:
      return block.description || block.content || '';
  }
}

export function formatDate(dateString: string | null): string {
  if (!dateString) return 'No date';

  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
