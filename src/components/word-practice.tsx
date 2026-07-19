"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WordCategory } from "@/types/content";
import type { WordItem } from "@/types/content";
import { useAudioPlayer } from "@/hooks/use-audio-player";
import { useRecorder } from "@/hooks/use-recorder";
import { useLearningSession } from "@/hooks/use-learning-session";
import { trackEventSafe } from "@/lib/track-event-safe";
import { getOrCreateSessionId } from "@/lib/session-id";
import { getCategoryTheme } from "@/lib/category-theme";
import { preloadImage } from "@/lib/preload-image";
import { AppFooter } from "./app-footer";
import { AudioPlayButton } from "./audio-play-button";
import { CompletionPanel } from "./completion-panel";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";
import { MicrophoneHelp } from "./microphone-help";
import { PracticeProgress } from "./practice-progress";
import { RecorderPanel } from "./recorder-panel";
import { RewardRevealModal } from "./reward-reveal-modal";
import { WordCard } from "./word-card";

interface WordPracticeProps {
  category: WordCategory;
  initialWordIndex?: number;
  initialComplete?: boolean;
}

type PendingNavigation = "next" | "complete";

export function WordPractice({
  category,
  initialWordIndex = 0,
  initialComplete = false,
}: WordPracticeProps) {
  const lastWordIdRef = useRef<string | null>(null);
  const theme = getCategoryTheme(category.slug);
  const [rewardModalWord, setRewardModalWord] = useState<WordItem | null>(null);
  const [pendingNavigation, setPendingNavigation] =
    useState<PendingNavigation | null>(null);

  const {
    state,
    currentWord,
    isFirstWord,
    isLastWord,
    markWordViewed,
    unlockReward,
    incrementAudioPlay,
    incrementRecordingStart,
    incrementRecordingPlayback,
    goPrevious,
    goNext,
    complete,
  } = useLearningSession(category, { initialWordIndex, initialComplete });

  const { isPlaying, errorMessage, play, stop: stopAudio } = useAudioPlayer(() => {
    incrementAudioPlay();
    trackEventSafe({
      eventName: "audio_play",
      pagePath: `/learn/${category.slug}`,
      categorySlug: category.slug,
      wordId: currentWord.id,
      wordIndex: state.currentWordIndex,
    });
  });

  const recorder = useRecorder(
    () => {
      incrementRecordingStart();
      trackEventSafe({
        eventName: "record_start",
        pagePath: `/learn/${category.slug}`,
        categorySlug: category.slug,
        wordId: currentWord.id,
        wordIndex: state.currentWordIndex,
      });
    },
    () => {
      trackEventSafe({
        eventName: "record_stop",
        pagePath: `/learn/${category.slug}`,
        categorySlug: category.slug,
        wordId: currentWord.id,
        wordIndex: state.currentWordIndex,
      });
    }
  );

  const trackRewardView = useCallback(
    (word: WordItem) => {
      trackEventSafe({
        eventName: "reward_view",
        pagePath: `/learn/${category.slug}`,
        categorySlug: category.slug,
        wordId: word.id,
        wordIndex: category.words.findIndex((item) => item.id === word.id),
      });
    },
    [category.slug, category.words]
  );

  const tryOpenRewardModal = useCallback(
    (word: WordItem, action: PendingNavigation): boolean => {
      if (!word.rewardCardImagePath) {
        return false;
      }
      if (state.unlockedRewardWordIds.includes(word.id)) {
        return false;
      }

      unlockReward(word.id);
      setRewardModalWord(word);
      setPendingNavigation(action);
      trackEventSafe({
        eventName: "reward_unlock",
        pagePath: `/learn/${category.slug}`,
        categorySlug: category.slug,
        wordId: word.id,
        wordIndex: category.words.findIndex((item) => item.id === word.id),
      });
      return true;
    },
    [category.slug, category.words, state.unlockedRewardWordIds, unlockReward]
  );

  const continueAfterReward = useCallback(() => {
    const action = pendingNavigation;
    setRewardModalWord(null);
    setPendingNavigation(null);

    if (action === "next") {
      goNext();
      return;
    }

    if (action === "complete") {
      trackEventSafe({
        eventName: "category_complete",
        pagePath: `/learn/${category.slug}`,
        categorySlug: category.slug,
      });
      complete();
    }
  }, [category.slug, complete, goNext, pendingNavigation]);

  useEffect(() => {
    if (lastWordIdRef.current === currentWord.id) {
      return;
    }
    lastWordIdRef.current = currentWord.id;
    markWordViewed(currentWord.id);
    trackEventSafe({
      eventName: "word_view",
      pagePath: `/learn/${category.slug}`,
      categorySlug: category.slug,
      wordId: currentWord.id,
      wordIndex: state.currentWordIndex,
    });
  }, [category.slug, currentWord.id, markWordViewed, state.currentWordIndex]);

  useEffect(() => {
    stopAudio();
    recorder.clearRecording();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentWord.id]);

  useEffect(() => {
    preloadImage(currentWord.rewardCardImagePath);
    preloadImage(category.words[state.currentWordIndex + 1]?.rewardCardImagePath);
  }, [
    category.words,
    currentWord.rewardCardImagePath,
    state.currentWordIndex,
  ]);

  const handlePrevious = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    trackEventSafe({
      eventName: "word_previous",
      pagePath: `/learn/${category.slug}`,
      categorySlug: category.slug,
      wordId: currentWord.id,
      wordIndex: state.currentWordIndex,
    });
    goPrevious();
  };

  const handleNext = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    trackEventSafe({
      eventName: "word_next",
      pagePath: `/learn/${category.slug}`,
      categorySlug: category.slug,
      wordId: currentWord.id,
      wordIndex: state.currentWordIndex,
    });

    if (tryOpenRewardModal(currentWord, "next")) {
      return;
    }

    goNext();
  };

  const handleComplete = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    if (tryOpenRewardModal(currentWord, "complete")) {
      return;
    }

    trackEventSafe({
      eventName: "category_complete",
      pagePath: `/learn/${category.slug}`,
      categorySlug: category.slug,
    });
    complete();
  };

  if (state.isCompleted) {
    return (
      <CompletionPanel
        category={category}
        sessionState={state}
        sessionId={getOrCreateSessionId()}
      />
    );
  }

  const previousHref = `/learn/${category.slug}?w=${state.currentWordIndex - 1}`;
  const nextHref = `/learn/${category.slug}?w=${state.currentWordIndex + 1}`;
  const completeHref = `/learn/${category.slug}?complete=1`;

  return (
    <>
      <div className="mobile-shell flex h-full flex-col gap-2 overflow-hidden">
        <header className="shrink-0 space-y-2 pt-0.5">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="btn-compact btn-compact-outline shrink-0 px-2.5"
            >
              <ChevronLeftIcon className="h-4 w-4" />
              返回
            </Link>
            <div className="min-w-0 flex-1 text-center">
              <p className="truncate text-sm font-bold text-slate-900">
                {theme.emoji} {category.nameZh}
              </p>
              <p className="truncate text-[11px] text-slate-400">
                {category.nameEn}
              </p>
            </div>
            <div className="w-[3.25rem]" aria-hidden="true" />
          </div>
          <PracticeProgress
            current={state.currentWordIndex + 1}
            total={category.words.length}
            accentColor={theme.accent}
          />
        </header>

        <WordCard word={currentWord} theme={theme} />

        <section className="card-soft grid shrink-0 grid-cols-2 gap-2 p-2">
          <AudioPlayButton
            isPlaying={isPlaying}
            errorMessage={errorMessage}
            onPlay={() => play(currentWord.audioPath)}
          />
          <RecorderPanel
            recorder={recorder}
            onPlaybackStart={() => {
              incrementRecordingPlayback();
              trackEventSafe({
                eventName: "record_playback",
                pagePath: `/learn/${category.slug}`,
                categorySlug: category.slug,
                wordId: currentWord.id,
                wordIndex: state.currentWordIndex,
              });
            }}
          />
        </section>

        <MicrophoneHelp message={recorder.errorMessage ?? ""} />

        <nav className="grid shrink-0 grid-cols-2 gap-2 pb-0.5">
          {isFirstWord ? (
            <span className="btn-compact btn-compact-outline opacity-40">
              <ChevronLeftIcon className="h-4 w-4" />
              上一个
            </span>
          ) : (
            <Link
              href={previousHref}
              onClick={handlePrevious}
              className="btn-compact btn-compact-outline"
            >
              <ChevronLeftIcon className="h-4 w-4" />
              上一个
            </Link>
          )}
          {isLastWord ? (
            <Link
              href={completeHref}
              onClick={handleComplete}
              className="btn-compact text-white"
              style={{ backgroundColor: theme.accent }}
            >
              完成
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href={nextHref}
              onClick={handleNext}
              className="btn-compact text-white"
              style={{ backgroundColor: theme.accent }}
            >
              下一个
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          )}
        </nav>

        <AppFooter compact />
      </div>

      {rewardModalWord ? (
        <RewardRevealModal
          word={rewardModalWord}
          theme={theme}
          onContinue={continueAfterReward}
          onView={() => trackRewardView(rewardModalWord)}
        />
      ) : null}
    </>
  );
}
