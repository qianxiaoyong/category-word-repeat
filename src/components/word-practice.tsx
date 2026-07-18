"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { WordCategory } from "@/types/content";
import { useAudioPlayer } from "@/hooks/use-audio-player";
import { useRecorder } from "@/hooks/use-recorder";
import { useLearningSession } from "@/hooks/use-learning-session";
import { trackEventSafe } from "@/lib/track-event-safe";
import { getOrCreateSessionId } from "@/lib/session-id";
import { AppFooter } from "./app-footer";
import { AudioPlayButton } from "./audio-play-button";
import { CompletionPanel } from "./completion-panel";
import { MicrophoneHelp } from "./microphone-help";
import { PracticeProgress } from "./practice-progress";
import { RecorderPanel } from "./recorder-panel";
import { WordCard } from "./word-card";

interface WordPracticeProps {
  category: WordCategory;
  initialWordIndex?: number;
  initialComplete?: boolean;
}

export function WordPractice({
  category,
  initialWordIndex = 0,
  initialComplete = false,
}: WordPracticeProps) {
  const lastWordIdRef = useRef<string | null>(null);

  const {
    state,
    currentWord,
    isFirstWord,
    isLastWord,
    markWordViewed,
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
    goNext();
  };

  const handleComplete = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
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
    <div className="mobile-shell flex h-full flex-col gap-1.5 overflow-hidden">
      <header className="flex shrink-0 items-center justify-between gap-2 py-0.5">
        <Link
          href="/"
          className="btn-compact btn-compact-outline min-w-[3rem] px-2 text-xs"
        >
          返回
        </Link>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-sm font-semibold text-slate-900">
            {category.nameZh}
          </p>
          <p className="truncate text-[10px] text-slate-400">{category.nameEn}</p>
        </div>
        <PracticeProgress
          current={state.currentWordIndex + 1}
          total={category.words.length}
        />
      </header>

      <WordCard word={currentWord} />

      <section className="grid shrink-0 grid-cols-[1fr_1fr] gap-1.5">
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

      <nav className="grid shrink-0 grid-cols-2 gap-1.5">
        {isFirstWord ? (
          <span className="btn-compact btn-compact-outline opacity-40">上一个</span>
        ) : (
          <Link
            href={previousHref}
            onClick={handlePrevious}
            className="btn-compact btn-compact-outline"
          >
            上一个
          </Link>
        )}
        {isLastWord ? (
          <Link
            href={completeHref}
            onClick={handleComplete}
            className="btn-compact btn-compact-primary"
          >
            完成
          </Link>
        ) : (
          <Link
            href={nextHref}
            onClick={handleNext}
            className="btn-compact btn-compact-primary"
          >
            下一个
          </Link>
        )}
      </nav>

      <AppFooter compact />
    </div>
  );
}
