import type { LearningEventInput } from "@/types/analytics";

export function trackEvent(input: LearningEventInput): void {
  if (typeof window === "undefined") {
    return;
  }

  const body = JSON.stringify(input);

  try {
    const sent = navigator.sendBeacon?.(
      "/api/events",
      new Blob([body], { type: "application/json" })
    );

    if (sent) {
      return;
    }
  } catch {
    // fall through to fetch
  }

  void fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    // fire-and-forget: analytics must not block UX
  });
}
