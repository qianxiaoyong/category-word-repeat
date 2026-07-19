"use client";



import { useEffect, useRef, useState } from "react";

import type { UseRecorderResult } from "@/hooks/use-recorder";

import { MicrophoneIcon, PlayIcon } from "./icons";



interface RecorderPanelProps {

  recorder: UseRecorderResult;

  onPlaybackStart?: () => void;

}



function formatDuration(seconds: number): string {

  const mins = Math.floor(seconds / 60);

  const secs = seconds % 60;

  return `${mins}:${secs.toString().padStart(2, "0")}`;

}



export function RecorderPanel({ recorder, onPlaybackStart }: RecorderPanelProps) {

  const playbackRef = useRef<HTMLAudioElement | null>(null);

  const [recordingSeconds, setRecordingSeconds] = useState(0);



  const { status, recordingUrl, startRecording, stopRecording } = recorder;



  const isRecording = status === "recording";

  const isRequesting = status === "requesting_permission";

  const canPlayback = Boolean(recordingUrl);



  useEffect(() => {

    if (!isRecording) {

      setRecordingSeconds(0);

      return;

    }



    const timer = window.setInterval(() => {

      setRecordingSeconds((prev) => prev + 1);

    }, 1000);



    return () => window.clearInterval(timer);

  }, [isRecording]);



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

    <div className="flex h-full flex-col gap-1.5">

      <button

        type="button"

        onClick={isRecording ? stopRecording : startRecording}

        disabled={isRequesting}

        className={`btn-compact min-h-[2.75rem] flex-1 disabled:opacity-60 ${

          isRecording ? "btn-compact-recording" : "btn-compact-accent"

        }`}

      >

        <MicrophoneIcon className="h-4 w-4" />

        {isRequesting

          ? "请求中…"

          : isRecording

            ? `停止录音 ${formatDuration(recordingSeconds)}`

            : "开始录音"}

      </button>

      <button

        type="button"

        onClick={handlePlayback}

        disabled={!canPlayback}

        className="btn-compact btn-compact-ghost min-h-[2.75rem] flex-1"

      >

        <PlayIcon className="h-4 w-4" />

        回放

      </button>

    </div>

  );

}


