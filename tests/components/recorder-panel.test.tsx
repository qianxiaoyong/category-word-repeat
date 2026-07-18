import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RecorderPanel } from "@/components/recorder-panel";
import type { UseRecorderResult } from "@/hooks/use-recorder";

function createRecorder(
  overrides: Partial<UseRecorderResult> = {}
): UseRecorderResult {
  return {
    status: "idle",
    recordingUrl: null,
    errorMessage: null,
    startRecording: vi.fn().mockResolvedValue(undefined),
    stopRecording: vi.fn(),
    clearRecording: vi.fn(),
    ...overrides,
  };
}

describe("RecorderPanel", () => {
  it("shows start recording button enabled without prior audio play", () => {
    const recorder = createRecorder();
    render(<RecorderPanel recorder={recorder} />);

    const startButton = screen.getByRole("button", { name: "开始录音" });
    expect(startButton).toBeInTheDocument();
    expect(startButton).not.toBeDisabled();
  });

  it("calls startRecording when clicked without audio dependency", async () => {
    const user = userEvent.setup();
    const recorder = createRecorder();
    render(<RecorderPanel recorder={recorder} />);

    await user.click(screen.getByRole("button", { name: "开始录音" }));
    expect(recorder.startRecording).toHaveBeenCalledTimes(1);
  });

  it("keeps record button enabled when permission denied", () => {
    const recorder = createRecorder({
      status: "permission_denied",
      errorMessage: "麦克风权限未开启，可以在浏览器设置中允许；也可以继续听原音。",
    });
    render(<RecorderPanel recorder={recorder} />);

    expect(screen.getByRole("button", { name: "开始录音" })).not.toBeDisabled();
    expect(screen.getByRole("button", { name: "回放" })).toBeDisabled();
  });
});
