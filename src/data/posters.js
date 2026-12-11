/**
 * Dynamic poster loader reading directly from the top-level `posters/` folder.
 *
 * Supported folder mapping (case-insensitive):
 * - `posters/typography/`          -> Typography (Top 3 · Feedback Picks)
 * - `posters/product ad designs/`  -> Product Ad Designs (Top 3 · Feedback Picks)
 * - `posters/more/`                -> More (Additional Designs)
 *
 * Supported image formats: PNG, JPG, JPEG, WEBP, SVG.
 * Adding, replacing, or removing artwork inside `posters/` automatically updates the gallery.
 */
const posterModules = import.meta.glob(
  '../../posters/**/*.{png,jpg,jpeg,webp,svg,PNG,JPG,JPEG,WEBP,SVG}',
  { eager: true, import: 'default' }
);

export const POSTER_CATEGORIES = [
  {
    id: 'typography',
    label: 'Typography',
    folders: ['typography'],
    badge: 'Top 3 · Feedback Picks',
    summary: 'Selected typographic poster designs chosen based on feedback.',
    prefix: 'Typography',
  },
  {
    id: 'product-ads',
    label: 'Product Ad Designs',
    folders: ['product ad designs', 'product-ad-designs'],
    badge: 'Top 3 · Feedback Picks',
    summary: 'Selected product advertisement poster concepts chosen based on feedback.',
    prefix: 'Product Ad',
  },
  {
    id: 'more',
    label: 'More',
    folders: ['more'],
    badge: 'Additional Designs',
    summary: 'Additional visual compositions and poster studies.',
    prefix: 'Design',
  },
];

function formatNeutralLabel(prefix, index, filename) {
  const stem = filename.replace(/\.[^/.]+$/, '').trim();
  const isGeneric = /^image(\s+copy(\s+\d+)?)?$/i.test(stem);

  if (isGeneric) {
    return `${prefix} ${String(index + 1).padStart(2, '0')}`;
  }

  return stem
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function sortFilenames(a, b) {
  const rank = (name) => {
    const lower = name.toLowerCase();
    if (/^image\.[^.]+$/.test(lower)) return 0;
    if (/^image copy\.[^.]+$/.test(lower)) return 1;
    const match = lower.match(/^image copy (\d+)\.[^.]+$/);
    if (match) return Number(match[1]);
    return 100;
  };

  const diff = rank(a) - rank(b);
  if (diff !== 0) return diff;
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

export function getPostersByCategory() {
  const grouped = {
    typography: [],
    'product-ads': [],
    more: [],
  };

  const rawEntries = Object.entries(posterModules).map(([path, src]) => {
    const normalized = path.replace(/\\/g, '/');
    const parts = normalized.split('/');
    const postersIdx = parts.lastIndexOf('posters');
    const folder = postersIdx >= 0 && parts[postersIdx + 1] ? parts[postersIdx + 1].toLowerCase() : '';
    const filename = parts[parts.length - 1] || '';

    return { path, src, folder, filename };
  });

  POSTER_CATEGORIES.forEach((category) => {
    const matching = rawEntries
      .filter((entry) => category.folders.includes(entry.folder))
      .sort((a, b) => sortFilenames(a.filename, b.filename));

    grouped[category.id] = matching.map((entry, idx) => {
      const title = formatNeutralLabel(category.prefix, idx, entry.filename);
      return {
        id: `${category.id}-${idx + 1}`,
        categoryId: category.id,
        categoryLabel: category.label,
        title,
        index: String(idx + 1).padStart(2, '0'),
        filename: entry.filename,
        src: entry.src,
        alt: `${title} — ${category.label} poster design by Kancharla Rahul`,
      };
    });
  });

  return grouped;
}
