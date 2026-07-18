"use client";

interface AudioPlayButtonProps {
  isPlaying: boolean;
  errorMessage: string | null;
  onPlay: () => void;
}

export function AudioPlayButton({
  isPlaying,
  errorMessage,
  onPlay,
}: AudioPlayButtonProps) {
  return (
    <div className="flex h-full flex-col gap-0.5">
      <button
        type="button"
        onClick={onPlay}
        className="btn-compact btn-compact-primary h-full min-h-[2.25rem] w-full"
      >
        {isPlaying ? "播放中" : "听原音"}
      </button>
      {errorMessage ? (
        <p className="truncate text-center text-[10px] text-amber-700">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
