import { Book } from '@/types';

export function generateId(): string {
  return `book_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function extractFileName(filePath: string): string {
  const parts = filePath.split('/');
  return parts[parts.length - 1];
}

export function getFileType(fileName: string): 'epub' | 'pdf' | null {
  const ext = fileName.toLowerCase().split('.').pop();
  if (ext === 'epub') return 'epub';
  if (ext === 'pdf') return 'pdf';
  return null;
}

export function createPlaceholderCover(title: string, author: string): string {
  const initials = `${title.charAt(0)}${author.charAt(0)}`.toUpperCase();
  const hue = Math.floor(Math.random() * 360);
  const gradient = `linear-gradient(135deg, hsl(${hue}, 60%, 40%), hsl(${hue + 30}, 70%, 50%))`;
  
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="450">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:hsl(${hue}, 60%, 40%)" />
          <stop offset="100%" style="stop-color:hsl(${hue + 30}, 70%, 50%)" />
        </linearGradient>
      </defs>
      <rect width="300" height="450" fill="url(#grad)" />
      <text x="50%" y="45%" font-family="Inter, sans-serif" font-size="80" font-weight="700" fill="white" text-anchor="middle" dominant-baseline="middle">${initials}</text>
      <text x="50%" y="60%" font-family="Inter, sans-serif" font-size="16" fill="rgba(255,255,255,0.8)" text-anchor="middle">${title.substring(0, 30)}</text>
    </svg>
  `.trim();
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

export async function extractEpubMetadata(file: File): Promise<{ title: string; author: string }> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const buffer = e.target?.result as ArrayBuffer;
        const book = (window as any).ePub(buffer);
        const metadata = await book.loaded.metadata;
        resolve({
          title: metadata.title || 'Unknown Title',
          author: metadata.creator || 'Unknown Author',
        });
      } catch {
        resolve({
          title: file.name.replace(/\.[^/.]+$/, ''),
          author: 'Unknown Author',
        });
      }
    };
    reader.readAsArrayBuffer(file);
  });
}

export function formatDate(timestamp: number): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestamp));
}

export function calculateProgress(current: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
}

export function getStatusLabel(status: Book['status']): string {
  switch (status) {
    case 'reading':
      return 'En lecture';
    case 'completed':
      return 'Terminé';
    case 'toread':
      return 'À lire';
    default:
      return status;
  }
}
