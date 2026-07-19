"use client";

import Link from "next/link";
import type { WordCategory } from "@/types/content";
import type { LearningSessionState } from "@/types/analytics";
import { trackEventSafe } from "@/lib/track-event-safe";
import { clientConfig } from "@/lib/client-config";
import { getStoredSource } from "@/lib/source-channel";
import { getCategoryTheme } from "@/lib/category-theme";
import { AppFooter } from "./app-footer";
import { SessionRewardCards } from "./session-reward-cards";

interface CompletionPanelProps {
  category: WordCategory;
  sessionState: LearningSessionState;
  sessionId: string;
}

interface StatCardProps {
  value: number;
  label: string;
  accentLight: string;
}

function StatCard({ value, label, accentLight }: StatCardProps) {
  return (
    <div
      className="rounded-xl px-3 py-2.5 text-center ring-1 ring-slate-100"
      style={{ backgroundColor: accentLight }}
    >
      <p className="text-xl font-bold text-slate-900">{value}</p>
      <p className="mt-0.5 text-xs text-slate-500">{label}</p>
    </div>
  );
}

export function CompletionPanel({
  category,
  sessionState,
}: CompletionPanelProps) {
  const signupUrl = clientConfig.signupUrl;
  const source = getStoredSource();
  const theme = getCategoryTheme(category.slug);
  const viewedCount = sessionState.viewedWordIds.length;

  const handleSignupClick = () => {
    trackEventSafe({
      eventName: "signup_click",
      pagePath: `/learn/${category.slug}`,
      categorySlug: category.slug,
    });

    if (!signupUrl) {
      return;
    }

    const url = new URL(signupUrl);
    url.searchParams.set("source", source === "direct" ? "web" : source);
    url.searchParams.set("category", category.slug);
    window.location.href = url.toString();
  };

  const handleRewardView = (wordId: string) => {
    trackEventSafe({
      eventName: "reward_view",
      pagePath: `/learn/${category.slug}`,
      categorySlug: category.slug,
      wordId,
      wordIndex: category.words.findIndex((word) => word.id === wordId),
    });
  };

  return (
    <section className="mobile-shell flex h-full flex-col gap-2 overflow-hidden">
      <div
        className="card-soft shrink-0 p-4 text-center"
        style={{
          background: `linear-gradient(180deg, ${theme.accentLight} 0%, #ffffff 100%)`,
        }}
      >
        <p className="text-3xl" aria-hidden="true">
          🎉
        </p>
        <h2 className="mt-1 text-lg font-bold text-slate-900">
          太棒了！完成{category.nameZh}分类
        </h2>
        <p className="mt-1 text-sm text-slate-500">继续加油，开口读更有自信</p>
      </div>

      <SessionRewardCards
        category={category}
        unlockedRewardWordIds={sessionState.unlockedRewardWordIds}
        onRewardView={handleRewardView}
      />

      <div className="grid min-h-0 flex-1 grid-cols-2 content-center gap-2 px-0.5">
        <StatCard value={viewedCount} label="看过单词" accentLight={theme.accentLight} />
        <StatCard
          value={sessionState.audioPlayCount}
          label="听原音"
          accentLight={theme.accentLight}
        />
        <StatCard
          value={sessionState.recordingStartCount}
          label="录音次数"
          accentLight={theme.accentLight}
        />
        <StatCard
          value={sessionState.recordingPlaybackCount}
          label="回放次数"
          accentLight={theme.accentLight}
        />
      </div>

      <div className="flex shrink-0 flex-col gap-2">
        <Link href="/" className="btn-compact btn-compact-outline">
          再选一个分类
        </Link>
        {signupUrl ? (
          <button
            type="button"
            onClick={handleSignupClick}
            className="btn-compact bg-orange-500 text-white active:bg-orange-600"
          >
            报名 7 天内测
          </button>
        ) : null}
      </div>

      <AppFooter compact />
    </section>
  );
}
