"use client";

import Link from "next/link";
import type { WordCategory } from "@/types/content";
import type { LearningSessionState } from "@/types/analytics";
import { trackEventSafe } from "@/lib/track-event-safe";
import { clientConfig } from "@/lib/client-config";
import { getStoredSource } from "@/lib/source-channel";
import { AppFooter } from "./app-footer";

interface CompletionPanelProps {
  category: WordCategory;
  sessionState: LearningSessionState;
  sessionId: string;
}

export function CompletionPanel({
  category,
  sessionState,
}: CompletionPanelProps) {
  const signupUrl = clientConfig.signupUrl;
  const source = getStoredSource();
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

  return (
    <section className="mobile-shell flex h-full flex-col justify-between gap-2 overflow-hidden rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          完成{category.nameZh}分类
        </h2>
        <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-slate-600">
          <li>看过 {viewedCount} 词</li>
          <li>原音 {sessionState.audioPlayCount} 次</li>
          <li>录音 {sessionState.recordingStartCount} 次</li>
          <li>回放 {sessionState.recordingPlaybackCount} 次</li>
        </ul>
      </div>

      <div className="flex shrink-0 flex-col gap-1.5">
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
