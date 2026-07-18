import type { LearningEventInput } from "@/types/analytics";
import { trackEvent } from "./analytics-client";
import { getOrCreateSessionId } from "./session-id";
import { getStoredSource } from "./source-channel";

export function trackEventSafe(
  input: Omit<LearningEventInput, "sessionId" | "source">
): void {
  try {
    trackEvent({
      ...input,
      sessionId: getOrCreateSessionId(),
      source: getStoredSource(),
    });
  } catch {
    // Analytics must never block interaction.
  }
}
