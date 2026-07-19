import { afterEach, describe, expect, it, vi } from "vitest";
import { preloadImage, resetPreloadedImagesForTests } from "./preload-image";

describe("preloadImage", () => {
  afterEach(() => {
    resetPreloadedImagesForTests();
    vi.restoreAllMocks();
  });

  it("starts loading each path only once", () => {
    const imageSpy = vi.spyOn(window, "Image").mockImplementation(function ImageMock() {
      return { src: "" } as HTMLImageElement;
    });

    preloadImage("/images/rewards/fruits/apple.webp");
    preloadImage("/images/rewards/fruits/apple.webp");
    preloadImage("/images/rewards/fruits/banana.webp");

    expect(imageSpy).toHaveBeenCalledTimes(2);
  });

  it("ignores empty paths", () => {
    const imageSpy = vi.spyOn(window, "Image").mockImplementation(function ImageMock() {
      return { src: "" } as HTMLImageElement;
    });

    preloadImage(undefined);

    expect(imageSpy).not.toHaveBeenCalled();
  });
});
