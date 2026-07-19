import { describe, expect, it } from "vitest";
import { getWordEmoji, isPlaceholderImage } from "./word-emoji";

describe("word-emoji", () => {
  it("returns word-specific emoji", () => {
    expect(getWordEmoji("apple")).toBe("🍎");
    expect(getWordEmoji("banana")).toBe("🍌");
  });

  it("detects tiny placeholder images", () => {
    expect(isPlaceholderImage(1, 1)).toBe(true);
    expect(isPlaceholderImage(64, 64)).toBe(false);
  });
});
