"use client";



import type { WordCategory } from "@/types/content";

import { CategoryCard } from "./category-card";



interface CategoryGridProps {

  categories: WordCategory[];

}



export function CategoryGrid({ categories }: CategoryGridProps) {

  return (

    <div className="flex min-h-0 flex-1 flex-col justify-center gap-3 py-2">

      {categories.map((category) => (

        <CategoryCard key={category.id} category={category} />

      ))}

    </div>

  );

}


