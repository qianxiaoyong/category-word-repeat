"use client";

import Image from "next/image";
import { useState } from "react";
import type { WordItem } from "@/types/content";

interface WordCardProps {
  word: WordItem;
}

export function WordCard({ word }: WordCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1">
      <div className="relative h-[min(28vh,9.5rem)] w-[min(28vh,9.5rem)] shrink-0 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
        {imageError ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">
            暂无图片
          </div>
        ) : (
          <Image
            src={word.imagePath}
            alt={word.textEn}
            fill
            className="pointer-events-none object-cover"
            sizes="40vw"
            onError={() => setImageError(true)}
            priority
          />
        )}
      </div>
      <h2 className="text-[1.75rem] font-bold leading-tight text-slate-900">
        {word.textEn}
      </h2>
      <p className="text-base text-slate-600">{word.translationZh}</p>
    </article>
  );
}
