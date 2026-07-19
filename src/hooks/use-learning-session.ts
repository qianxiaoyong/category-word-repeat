"use client";

import { useCallback, useMemo, useState } from "react";
import type { WordCategory } from "@/types/content";
import type { LearningSessionState } from "@/types/analytics";

function createInitialState(
  categorySlug: string,
  initialWordIndex: number,
  initialComplete: boolean
): LearningSessionState {
  return {
    categorySlug,
    currentWordIndex: initialWordIndex,
    viewedWordIds: [],
    unlockedRewardWordIds: [],
    audioPlayCount: 0,
    recordingStartCount: 0,
    recordingPlaybackCount: 0,
    startedAt: Date.now(),
    completedAt: initialComplete ? Date.now() : null,
    isCompleted: initialComplete,
  };
}

interface UseLearningSessionOptions {
  initialWordIndex?: number;
  initialComplete?: boolean;
}

export function useLearningSession(
  category: WordCategory,
  options: UseLearningSessionOptions = {}
) {
  const { initialWordIndex = 0, initialComplete = false } = options;

  const [state, setState] = useState<LearningSessionState>(() =>
    createInitialState(category.slug, initialWordIndex, initialComplete)
  );

  const currentWord = useMemo(
    () => category.words[state.currentWordIndex],
    [category.words, state.currentWordIndex]
  );

  const markWordViewed = useCallback((wordId: string) => {
    setState((prev) => {
      if (prev.viewedWordIds.includes(wordId)) {
        return prev;
      }
      return {
        ...prev,
        viewedWordIds: [...prev.viewedWordIds, wordId],
      };
    });
  }, []);

  const unlockReward = useCallback((wordId: string) => {
    setState((prev) => {
      if (prev.unlockedRewardWordIds.includes(wordId)) {
        return prev;
      }
      return {
        ...prev,
        unlockedRewardWordIds: [...prev.unlockedRewardWordIds, wordId],
      };
    });
  }, []);

  const incrementAudioPlay = useCallback(() => {
    setState((prev) => ({
      ...prev,
      audioPlayCount: prev.audioPlayCount + 1,
    }));
  }, []);

  const incrementRecordingStart = useCallback(() => {
    setState((prev) => ({
      ...prev,
      recordingStartCount: prev.recordingStartCount + 1,
    }));
  }, []);

  const incrementRecordingPlayback = useCallback(() => {
    setState((prev) => ({
      ...prev,
      recordingPlaybackCount: prev.recordingPlaybackCount + 1,
    }));
  }, []);

  const goPrevious = useCallback(() => {
    setState((prev) => {
      if (prev.isCompleted || prev.currentWordIndex === 0) {
        return prev;
      }
      return {
        ...prev,
        currentWordIndex: prev.currentWordIndex - 1,
      };
    });
  }, []);

  const goNext = useCallback(() => {
    setState((prev) => {
      if (prev.isCompleted) {
        return prev;
      }
      if (prev.currentWordIndex >= category.words.length - 1) {
        return prev;
      }
      return {
        ...prev,
        currentWordIndex: prev.currentWordIndex + 1,
      };
    });
  }, [category.words.length]);

  const complete = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isCompleted: true,
      completedAt: Date.now(),
    }));
  }, []);

  const isFirstWord = state.currentWordIndex === 0;
  const isLastWord = state.currentWordIndex === category.words.length - 1;

  return {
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
  };
}
