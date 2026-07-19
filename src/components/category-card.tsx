"use client";



import Image from "next/image";

import Link from "next/link";

import type { WordCategory } from "@/types/content";

import { getCategoryTheme } from "@/lib/category-theme";

import { trackEventSafe } from "@/lib/track-event-safe";

import { ChevronRightIcon } from "./icons";



interface CategoryCardProps {

  category: WordCategory;

}



export function CategoryCard({ category }: CategoryCardProps) {

  const theme = getCategoryTheme(category.slug);



  const handleStart = () => {

    trackEventSafe({

      eventName: "category_select",

      pagePath: "/",

      categorySlug: category.slug,

    });

  };



  return (

    <Link

      href={`/learn/${category.slug}`}

      onClick={handleStart}

      className="card-soft flex items-center gap-3 border-l-4 p-3 transition-transform active:scale-[0.98]"

      style={{

        borderLeftColor: theme.accent,

      }}

    >

      <div

        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"

        style={{ backgroundColor: theme.accentLight }}

      >

        <Image

          src={category.coverImagePath}

          alt={category.nameZh}

          fill

          className="pointer-events-none object-cover"

          sizes="64px"

        />

      </div>



      <div className="min-w-0 flex-1">

        <div className="flex items-center gap-1.5">

          <span className="text-base" aria-hidden="true">

            {theme.emoji}

          </span>

          <h2 className="truncate text-base font-bold text-slate-900">

            {category.nameZh}

          </h2>

        </div>

        <p className="truncate text-xs text-slate-500">{category.nameEn}</p>

        <p className="mt-0.5 text-xs text-slate-400">

          {category.words.length} 个单词

        </p>

      </div>



      <span

        className="btn-pill gap-1"

        style={{ backgroundColor: theme.accent }}

      >

        开始跟读

        <ChevronRightIcon className="h-3.5 w-3.5" />

      </span>

    </Link>

  );

}


