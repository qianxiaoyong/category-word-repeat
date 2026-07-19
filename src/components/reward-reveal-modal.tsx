"use client";

import { useEffect, useState } from "react";
import type { WordItem } from "@/types/content";
import type { CategoryTheme } from "@/lib/category-theme";

interface RewardRevealModalProps {
  word: WordItem;
  theme: CategoryTheme;
  onContinue: () => void;
  onView?: () => void;
}

export function RewardRevealModal({
  word,
  theme,
  onContinue,
  onView,
}: RewardRevealModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    onView?.();
    // Reward view should fire once when the modal opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!word.rewardCardImagePath) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/55 p-3 sm:items-center">
      <div
        className="card-soft flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reward-modal-title"
      >
        <div
          className="shrink-0 px-4 py-3 text-center"
          style={{
            background: `linear-gradient(180deg, ${theme.accentLight} 0%, #ffffff 100%)`,
          }}
        >
          <p className="text-2xl" aria-hidden="true">
            ✨
          </p>
          <h2
            id="reward-modal-title"
            className="mt-1 text-base font-bold text-slate-900"
          >
            恭喜获得单词图卡！
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {word.textEn} · {word.translationZh}
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-3 py-3">
          {isLoading ? (
            <p className="py-8 text-center text-sm text-slate-400">图卡加载中…</p>
          ) : null}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={word.rewardCardImagePath}
            alt={`${word.textEn} 单词图卡`}
            className={`mx-auto w-full rounded-xl bg-white shadow-sm ${
              isLoading ? "hidden" : "block"
            }`}
            onLoad={() => setIsLoading(false)}
            onError={() => setIsLoading(false)}
          />
        </div>

        <div className="shrink-0 border-t border-slate-100 p-3">
          <button
            type="button"
            onClick={onContinue}
            className="btn-compact w-full text-white"
            style={{ backgroundColor: theme.accent }}
          >
            继续学习
          </button>
        </div>
      </div>
    </div>
  );
}
