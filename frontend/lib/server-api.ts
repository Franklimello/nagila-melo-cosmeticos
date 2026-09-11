// Server-side data fetching for public storefront pages (Home, category,
// product). These render as Server Components for SEO (docs/REQUIREMENTS.md
// §28), so they use `fetch` directly rather than the client-oriented `api`
// Axios instance in lib/api.ts (which depends on the Firebase client SDK).

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

type QueryParams = Record<string, string | number | boolean | undefined>;

function buildUrl(path: string, params?: QueryParams): string {
  const url = new URL(`${API_URL}${path}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

// Public catalog data changes infrequently; a short revalidation window
// balances freshness against not hammering the API on every request.
const REVALIDATE_SECONDS = 60;

export async function serverGet<T>(path: string, params?: QueryParams): Promise<T> {
  const response = await fetch(buildUrl(path, params), { next: { revalidate: REVALIDATE_SECONDS } });

  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

// Same as serverGet, but returns null on 404 instead of throwing — for pages
// that need to call Next's notFound() themselves.
export async function serverGetOrNull<T>(path: string, params?: QueryParams): Promise<T | null> {
  const response = await fetch(buildUrl(path, params), { next: { revalidate: REVALIDATE_SECONDS } });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}
