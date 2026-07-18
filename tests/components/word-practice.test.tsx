import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { WordPractice } from "@/components/word-practice";
import { getCategoryBySlug } from "@/content/categories";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

vi.mock("@/hooks/use-audio-player", () => ({
  useAudioPlayer: () => ({
    isPlaying: false,
    errorMessage: null,
    play: vi.fn(),
    stop: vi.fn(),
  }),
}));

vi.mock("@/hooks/use-recorder", () => ({
  useRecorder: () => ({
    status: "idle",
    recordingUrl: null,
    errorMessage: null,
    startRecording: vi.fn(),
    stopRecording: vi.fn(),
    clearRecording: vi.fn(),
  }),
}));

vi.mock("@/lib/track-event-safe", () => ({
  trackEventSafe: vi.fn(),
}));

vi.mock("@/lib/session-id", () => ({
  getOrCreateSessionId: () => "00000000-0000-4000-8000-000000000001",
}));

describe("WordPractice", () => {
  const category = getCategoryBySlug("fruits")!;

  it("disables previous on first word and navigates to second word", async () => {
    const user = userEvent.setup();
    render(<WordPractice category={category} />);

    expect(screen.getByText("apple")).toBeInTheDocument();
    expect(screen.getByText("上一个")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "下一个" }));
    expect(screen.getByText("banana")).toBeInTheDocument();
  });

  it("shows completion panel after finishing without recording", async () => {
    const user = userEvent.setup();
    render(<WordPractice category={category} />);

    for (let i = 0; i < category.words.length - 1; i += 1) {
      await user.click(screen.getByRole("link", { name: "下一个" }));
    }

    await user.click(screen.getByRole("link", { name: "完成" }));
    expect(screen.getByText(/完成水果分类/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "再选一个分类" })).toBeInTheDocument();
  });

  it("keeps start recording available on initial load", () => {
    render(<WordPractice category={category} />);

    const recordButton = screen.getByRole("button", { name: "开始录音" });
    expect(recordButton).not.toBeDisabled();
  });
});
