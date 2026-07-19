"use client";

import Image from "next/image";
import { useState } from "react";
import type { WordItem } from "@/types/content";
import type { CategoryTheme } from "@/lib/category-theme";
import { getWordEmoji, isPlaceholderImage } from "@/lib/word-emoji";

interface WordCardProps {
  word: WordItem;
  theme: CategoryTheme;
}

export function WordCard({ word, theme }: WordCardProps) {
  const [showEmojiFallback, setShowEmojiFallback] = useState(false);
  const wordEmoji = getWordEmoji(word.textEn);

  const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    if (isPlaceholderImage(image.naturalWidth, image.naturalHeight)) {
      setShowEmojiFallback(true);
    }
  };

  return (
    <article className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-1">
      <div
        className="card-soft relative aspect-square w-[min(42vh,13rem)] shrink-0 overflow-hidden rounded-2xl border-l-4"
        style={{
          backgroundColor: theme.accentLight,
          borderLeftColor: theme.accent,
        }}
      >
        {showEmojiFallback ? (
          <div className="flex h-full items-center justify-center">
            <span className="text-[5.5rem] leading-none drop-shadow-sm" aria-hidden="true">
              {wordEmoji}
            </span>
          </div>
        ) : (
          <Image
            src={word.imagePath}
            alt={word.textEn}
            fill
            className="pointer-events-none object-cover"
            sizes="50vw"
            onLoad={handleImageLoad}
            onError={() => setShowEmojiFallback(true)}
            priority
          />
        )}
      </div>
      <div className="text-center">
        <h2 className="text-[2.125rem] font-bold leading-tight tracking-tight text-slate-900">
          {word.textEn}
        </h2>
        <p className="mt-1 text-lg text-slate-500">{word.translationZh}</p>
      </div>
    </article>
  );
}
