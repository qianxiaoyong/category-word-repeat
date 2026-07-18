"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseAudioPlayerResult {
  isPlaying: boolean;
  errorMessage: string | null;
  play: (audioPath: string) => Promise<void>;
  stop: () => void;
}

export function useAudioPlayer(
  onPlaySuccess?: (audioPath: string) => void
): UseAudioPlayerResult {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
  }, []);

  const play = useCallback(
    async (audioPath: string) => {
      setErrorMessage(null);
      stop();

      const audio = new Audio(audioPath);
      audioRef.current = audio;

      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => {
        setIsPlaying(false);
        setErrorMessage("原音暂时无法播放");
      };

      try {
        await audio.play();
        setIsPlaying(true);
        onPlaySuccess?.(audioPath);
      } catch {
        setIsPlaying(false);
        setErrorMessage("原音暂时无法播放");
      }
    },
    [onPlaySuccess, stop]
  );

  useEffect(() => {
    return () => {
      stop();
      audioRef.current = null;
    };
  }, [stop]);

  return { isPlaying, errorMessage, play, stop };
}
