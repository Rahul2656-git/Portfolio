/**
 * Dynamic Motion Graphics video loader.
 *
 * Inspects both `motion graphics/` (actual workspace folder) and `motion-graphics/`
 * at the project root so existing assets load reliably without moving or renaming files.
 *
 * Supported formats: MP4, WebM, MOV (browser-compatible video formats).
 * Builds cleanly even if the folder is temporarily empty.
 */
const motionModules = import.meta.glob(
  [
    '../../motion graphics/**/*.{mp4,MP4,webm,WEBM,mov,MOV}',
    '../../motion-graphics/**/*.{mp4,MP4,webm,WEBM,mov,MOV}',
  ],
  { eager: true, import: 'default' }
);

function formatMotionTitle(index, filename) {
  const stem = filename.replace(/\.[^/.]+$/, '').trim();
  const isCameraOrGeneric = /^(img[_-]?\d+|vid[_-]?\d+|video[_-]?\d+|motion[_-]?\d+|clip[_-]?\d+)$/i.test(
    stem
  );

  if (isCameraOrGeneric) {
    return `Motion Study ${String(index + 1).padStart(2, '0')}`;
  }

  return stem
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getMotionGraphics() {
  const entries = Object.entries(motionModules)
    .map(([path, src]) => {
      const normalized = path.replace(/\\/g, '/');
      const parts = normalized.split('/');
      const filename = parts[parts.length - 1] || '';
      return { path: normalized, src, filename };
    })
    .sort((a, b) =>
      a.filename.localeCompare(b.filename, undefined, { numeric: true, sensitivity: 'base' })
    );

  return entries.map((entry, idx) => {
    const title = formatMotionTitle(idx, entry.filename);
    return {
      id: `motion-${idx + 1}`,
      index: String(idx + 1).padStart(2, '0'),
      title,
      filename: entry.filename,
      src: entry.src,
      categoryLabel: 'Motion Graphics',
      alt: `${title} — motion graphics piece by Kancharla Rahul`,
    };
  });
}
