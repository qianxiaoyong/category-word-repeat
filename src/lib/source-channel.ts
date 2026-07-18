const SOURCE_STORAGE_KEY = "category_word_repeat_source";
const SOURCE_PATTERN = /^[a-zA-Z0-9_-]{1,50}$/;

export function normalizeSource(source: string | null | undefined): string {
  if (!source || !SOURCE_PATTERN.test(source)) {
    return "direct";
  }
  return source;
}

export function captureSourceFromSearch(search: string): string {
  const params = new URLSearchParams(search);
  const source = normalizeSource(params.get("source"));
  if (typeof window !== "undefined") {
    sessionStorage.setItem(SOURCE_STORAGE_KEY, source);
  }
  return source;
}

export function getStoredSource(): string {
  if (typeof window === "undefined") {
    return "direct";
  }
  return normalizeSource(sessionStorage.getItem(SOURCE_STORAGE_KEY));
}
