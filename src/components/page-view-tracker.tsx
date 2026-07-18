"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics-client";
import { getOrCreateSessionId } from "@/lib/session-id";
import { captureSourceFromSearch, getStoredSource } from "@/lib/source-channel";

interface PageViewTrackerProps {
  pagePath: string;
}

export function PageViewTracker({ pagePath }: PageViewTrackerProps) {
  useEffect(() => {
    captureSourceFromSearch(window.location.search);
    const sessionId = getOrCreateSessionId();
    const source = getStoredSource();

    trackEvent({
      sessionId,
      source,
      eventName: "page_view",
      pagePath,
    });
  }, [pagePath]);

  return null;
}
