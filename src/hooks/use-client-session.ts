"use client";

import { useSyncExternalStore } from "react";
import { getOrCreateSessionId } from "@/lib/session-id";
import {
  captureSourceFromSearch,
  getStoredSource,
} from "@/lib/source-channel";

function subscribe(): () => void {
  return () => {};
}

function getClientSessionId(): string {
  captureSourceFromSearch(window.location.search);
  return getOrCreateSessionId();
}

function getClientSource(): string {
  captureSourceFromSearch(window.location.search);
  return getStoredSource();
}

export function useClientSessionId(): string {
  return useSyncExternalStore(subscribe, getClientSessionId, () => "");
}

export function useClientSource(): string {
  return useSyncExternalStore(subscribe, getClientSource, () => "direct");
}
