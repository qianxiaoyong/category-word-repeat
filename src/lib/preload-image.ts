const preloadedPaths = new Set<string>();

export function preloadImage(path: string | undefined): void {
  if (!path || preloadedPaths.has(path)) {
    return;
  }

  if (typeof window === "undefined") {
    return;
  }

  preloadedPaths.add(path);
  const image = new window.Image();
  image.src = path;
}

export function resetPreloadedImagesForTests(): void {
  preloadedPaths.clear();
}
