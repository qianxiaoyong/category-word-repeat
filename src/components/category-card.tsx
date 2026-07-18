"use client";

import Image from "next/image";
import Link from "next/link";
import type { WordCategory } from "@/types/content";
import { trackEventSafe } from "@/lib/track-event-safe";

interface CategoryCardProps {
  category: WordCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const handleStart = () => {
    trackEventSafe({
      eventName: "category_select",
      pagePath: "/",
      categorySlug: category.slug,
    });
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
      <div className="relative h-[4.5rem] w-full bg-slate-100">
        <Image
          src={category.coverImagePath}
          alt={category.nameZh}
          fill
          className="pointer-events-none object-cover"
          sizes="33vw"
        />
      </div>
      <div className="flex flex-1 flex-col items-center gap-0.5 px-1.5 py-2">
        <h2 className="text-sm font-bold text-slate-900">{category.nameZh}</h2>
        <p className="text-[10px] text-slate-400">{category.nameEn}</p>
        <p className="text-[10px] text-slate-400">{category.words.length} 词</p>
        <Link
          href={`/learn/${category.slug}`}
          onClick={handleStart}
          className="btn-compact btn-compact-primary mt-1 w-full"
        >
          开始跟读
        </Link>
      </div>
    </article>
  );
}
