const COMBINING_DIACRITICS = /[̀-ͯ]/g;

// Converts a display name into a URL-friendly slug (docs/PROJECT-BRIEF.md §23 —
// friendly URLs like /perfumes/perfume-masculino-x, not /product?id=123).
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(COMBINING_DIACRITICS, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
