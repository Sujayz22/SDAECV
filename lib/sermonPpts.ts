export interface SanitySermonPpt {
  _id?: string;
  title: string;
  speaker: string;
  sermonDate: string;
  driveUrl?: string;
  description?: string;
}

export const SERMON_PPT_PROJECTION = `{
  _id,
  title,
  speaker,
  sermonDate,
  driveUrl,
  description
}`;

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/**
 * Formats a YYYY-MM-DD sermonDate safely without timezone drift.
 */
export function formatSermonDate(dateStr?: string): {
  full: string;
  month: string;
  day: string;
  year: string;
} {
  if (!dateStr) {
    return { full: '', month: '', day: '', year: '' };
  }

  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const year = parts[0];
    const monthIndex = parseInt(parts[1], 10) - 1;
    const dayNum = parseInt(parts[2], 10);
    const month = MONTHS_SHORT[monthIndex] || parts[1];
    if (!Number.isNaN(dayNum)) {
      return {
        full: `${month} ${dayNum}, ${year}`,
        month: month.toUpperCase(),
        day: String(dayNum).padStart(2, '0'),
        year,
      };
    }
  }

  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    const month = MONTHS_SHORT[parsed.getMonth()];
    const day = String(parsed.getDate()).padStart(2, '0');
    const year = String(parsed.getFullYear());
    return {
      full: `${month} ${parsed.getDate()}, ${year}`,
      month: month.toUpperCase(),
      day,
      year,
    };
  }

  return { full: dateStr, month: '', day: '', year: '' };
}
