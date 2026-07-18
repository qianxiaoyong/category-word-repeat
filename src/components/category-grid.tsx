"use client";

import type { WordCategory } from "@/types/content";
import { CategoryCard } from "./category-card";

interface CategoryGridProps {
  categories: WordCategory[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-3 gap-2 content-center py-1">
      {categories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}
