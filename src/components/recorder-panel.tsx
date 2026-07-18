"use client";

import { useRef } from "react";
import type { UseRecorderResult } from "@/hooks/use-recorder";

interface RecorderPanelProps {
  recorder: UseRecorderResult;
  onPlaybackStart?: () => void;
}

export function RecorderPanel({ recorder, onPlaybackStart }: RecorderPanelProps) {
  const playbackRef = useRef<HTMLAudioElement | null>(null);

  const {
    status,
    recordingUrl,
    startRecording,
    stopRecording,
  } = recorder;

  const isRecording = status === "recording";
  const isRequesting = status === "requesting_permission";
  const canPlayback = Boolean(recordingUrl);

  const handlePlayback = async () => {
    if (!recordingUrl) {
      return;
    }

    if (!playbackRef.current) {
      playbackRef.current = new Audio();
    }

    const audio = playbackRef.current;
    audio.src = recordingUrl;

    try {
      await audio.play();
      onPlaybackStart?.();
    } catch {
      // playback failure should not block navigation
    }
  };

  return (
    <div className="flex h-full flex-col gap-1">
      <button
        type="button"
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isRequesting}
        className="btn-compact btn-compact-accent min-h-[2.25rem] flex-1 disabled:opacity-60"
      >
        {isRequesting ? "请求中" : isRecording ? "停止录音" : "开始录音"}
      </button>
      <button
        type="button"
        onClick={handlePlayback}
        disabled={!canPlayback}
        className="btn-compact btn-compact-ghost min-h-[2.25rem] flex-1"
      >
        回放
      </button>
    </div>
  );
}
