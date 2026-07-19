"use client";

import { useMemo, useState } from "react";
import type { WordCategory } from "@/types/content";
import { getCategoryTheme } from "@/lib/category-theme";
import { RewardRevealModal } from "./reward-reveal-modal";

interface SessionRewardCardsProps {
  category: WordCategory;
  unlockedRewardWordIds: string[];
  onRewardView?: (wordId: string) => void;
}

export function SessionRewardCards({
  category,
  unlockedRewardWordIds,
  onRewardView,
}: SessionRewardCardsProps) {
  const [previewWordId, setPreviewWordId] = useState<string | null>(null);
  const theme = getCategoryTheme(category.slug);

  const unlockedWords = useMemo(
    () =>
      category.words.filter(
        (word) =>
          unlockedRewardWordIds.includes(word.id) && word.rewardCardImagePath
      ),
    [category.words, unlockedRewardWordIds]
  );

  const previewWord = unlockedWords.find((word) => word.id === previewWordId);

  if (unlockedWords.length === 0) {
    return null;
  }

  return (
    <>
      <section className="card-soft shrink-0 p-3">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">本次获得图卡</h3>
          <span className="text-xs text-slate-500">{unlockedWords.length} 张</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {unlockedWords.map((word) => (
            <button
              key={word.id}
              type="button"
              onClick={() => {
                setPreviewWordId(word.id);
                onRewardView?.(word.id);
              }}
              className="w-16 shrink-0 text-left"
            >
              <div
                className="overflow-hidden rounded-lg ring-1 ring-slate-100"
                style={{ backgroundColor: theme.accentLight }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={word.rewardCardImagePath}
                  alt={word.textEn}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <p className="mt-1 truncate text-[10px] font-medium text-slate-600">
                {word.textEn}
              </p>
            </button>
          ))}
        </div>
      </section>

      {previewWord ? (
        <RewardRevealModal
          word={previewWord}
          theme={theme}
          onContinue={() => setPreviewWordId(null)}
          onView={() => onRewardView?.(previewWord.id)}
        />
      ) : null}
    </>
  );
}
