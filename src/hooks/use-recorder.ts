"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { revokeObjectUrl } from "@/lib/object-url";
import type { RecorderStatus } from "@/types/recorder";

export interface UseRecorderResult {
  status: RecorderStatus;
  recordingUrl: string | null;
  errorMessage: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  clearRecording: () => void;
}

export function useRecorder(
  onRecordStart?: () => void,
  onRecordStop?: () => void
): UseRecorderResult {
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const isStartingRef = useRef(false);

  const cleanupStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    mediaRecorderRef.current = null;
  }, []);

  const clearRecording = useCallback(() => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    cleanupStream();
    setRecordingUrl((prev) => {
      revokeObjectUrl(prev);
      return null;
    });
    chunksRef.current = [];
    setErrorMessage(null);
    setStatus("idle");
    isStartingRef.current = false;
  }, [cleanupStream]);

  const startRecording = useCallback(async () => {
    if (isStartingRef.current || mediaRecorderRef.current?.state === "recording") {
      return;
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setStatus("unsupported");
      setErrorMessage("当前浏览器暂不支持录音，你仍然可以听原音并继续学习。");
      return;
    }

    isStartingRef.current = true;
    setErrorMessage(null);
    setStatus("requesting_permission");

    try {
      clearRecording();

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        cleanupStream();
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        chunksRef.current = [];

        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setRecordingUrl(url);
          setStatus("ready");
          onRecordStop?.();
        } else {
          setStatus("error");
          setErrorMessage("录音没有成功，请重试。");
        }
        isStartingRef.current = false;
      };

      recorder.onerror = () => {
        cleanupStream();
        setStatus("error");
        setErrorMessage("录音没有成功，请重试。");
        isStartingRef.current = false;
      };

      recorder.start();
      setStatus("recording");
      onRecordStart?.();
      isStartingRef.current = false;
    } catch (error) {
      cleanupStream();
      isStartingRef.current = false;

      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setStatus("permission_denied");
        setErrorMessage(
          "麦克风权限未开启，可以在浏览器设置中允许；也可以继续听原音。"
        );
        return;
      }

      setStatus("error");
      setErrorMessage("录音没有成功，请重试。");
    }
  }, [cleanupStream, clearRecording, onRecordStart, onRecordStop]);

  const stopRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (recorder?.state === "recording") {
      recorder.stop();
    }
  }, []);

  useEffect(() => {
    return () => {
      clearRecording();
    };
  }, [clearRecording]);

  return {
    status,
    recordingUrl,
    errorMessage,
    startRecording,
    stopRecording,
    clearRecording,
  };
}
