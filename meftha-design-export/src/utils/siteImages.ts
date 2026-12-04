import { FOUNDERS, PORTFOLIO_PROJECTS, TEAM_PHOTOS } from '../../src - Copy/data/meftheContent';

export interface ImageSlot {
  id: string;
  label: string;
  group: 'Founders' | 'Featured projects' | 'Team';
  hint: string;
  fallback: string; // the built-in image, captured before any override is applied
}

// Captured once at load, so "Reset" can always restore the original images.
export const IMAGE_SLOTS: ImageSlot[] = [
  ...FOUNDERS.map((f) => ({
    id: `founder-${f.id}`,
    label: f.name,
    group: 'Founders' as const,
    hint: 'Square photo, at least 800 x 800 px',
    fallback: f.photo,
  })),
  ...PORTFOLIO_PROJECTS.map((p) => ({
    id: `project-${p.id}`,
    label: p.title,
    group: 'Featured projects' as const,
    hint: 'Landscape image, about 1600 x 900 px',
    fallback: p.image,
  })),
  {
    id: 'team-group',
    label: 'Team group photo',
    group: 'Team' as const,
    hint: 'Wide group photo, at least 1600 px wide',
    fallback: TEAM_PHOTOS.heroGroup,
  },
];

const fallbackOf = (id: string) => IMAGE_SLOTS.find((s) => s.id === id)?.fallback ?? '';

/** Writes the saved images into the site's data objects (they are read at render time). */
export function applyImageOverrides(map: Record<string, string>): void {
  FOUNDERS.forEach((f) => {
    const id = `founder-${f.id}`;
    f.photo = map[id] ?? fallbackOf(id);
  });
  PORTFOLIO_PROJECTS.forEach((p) => {
    const id = `project-${p.id}`;
    p.image = map[id] ?? fallbackOf(id);
  });
  const team = map['team-group'] ?? fallbackOf('team-group');
  TEAM_PHOTOS.heroGroup = team;
  TEAM_PHOTOS.cultureGroup = team;
}

export async function fetchImageOverrides(): Promise<Record<string, string>> {
  try {
    const res = await fetch('/api/images', { cache: 'no-store' });
    if (!res.ok) return {};
    const data = await res.json();
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}

/** Shrinks a photo in the browser (max 1600 px, JPEG) so uploads stay small and fast. */
export function resizeToDataUrl(file: File, maxSide = 1600, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas not supported'));
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read that image file.'));
    };
    img.src = url;
  });
}