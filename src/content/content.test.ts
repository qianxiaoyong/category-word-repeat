import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { categories, getCategoryBySlug, getEnabledCategories } from "./categories";
import { categoriesSchema } from "./content-schema";

const publicRoot = join(process.cwd(), "public");

describe("content integrity", () => {
  it("validates all categories with zod schema", () => {
    expect(() => categoriesSchema.parse(categories)).not.toThrow();
  });

  it("has exactly 3 enabled categories", () => {
    expect(getEnabledCategories()).toHaveLength(3);
  });

  it("each category has exactly 8 words", () => {
    for (const category of getEnabledCategories()) {
      expect(category.words).toHaveLength(8);
    }
  });

  it("has unique category slugs", () => {
    const slugs = categories.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has unique word ids across all categories", () => {
    const ids = categories.flatMap((c) => c.words.map((w) => w.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique order within each category", () => {
    for (const category of categories) {
      const orders = category.words.map((w) => w.order);
      expect(new Set(orders).size).toBe(orders.length);
    }
  });

  it("each word has required fields", () => {
    for (const category of categories) {
      for (const word of category.words) {
        expect(word.textEn.length).toBeGreaterThan(0);
        expect(word.translationZh.length).toBeGreaterThan(0);
        expect(word.imagePath.length).toBeGreaterThan(0);
        expect(word.audioPath.length).toBeGreaterThan(0);
        if (word.rewardCardImagePath) {
          expect(word.rewardCardImagePath.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("getCategoryBySlug returns correct category", () => {
    expect(getCategoryBySlug("fruits")?.nameZh).toBe("水果");
    expect(getCategoryBySlug("invalid")).toBeUndefined();
  });

  it("static asset files exist on disk", () => {
    for (const category of categories) {
      expect(existsSync(join(publicRoot, category.coverImagePath))).toBe(true);
      for (const word of category.words) {
        expect(existsSync(join(publicRoot, word.imagePath))).toBe(true);
        expect(existsSync(join(publicRoot, word.audioPath))).toBe(true);
        if (word.rewardCardImagePath) {
          expect(existsSync(join(publicRoot, word.rewardCardImagePath))).toBe(true);
        }
      }
    }
  });
});
