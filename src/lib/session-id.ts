const VISITOR_STORAGE_KEY = "category_word_repeat_visitor_id";
const LEGACY_SESSION_STORAGE_KEY = "category_word_repeat_session_id";

function createFallbackUuid(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = Math.floor(Math.random() * 16);
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

function createVisitorId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    try {
      return crypto.randomUUID();
    } catch {
      // Non-HTTPS LAN access on mobile may reject randomUUID.
    }
  }
  return createFallbackUuid();
}

function readLegacySessionId(): string | null {
  try {
    return sessionStorage.getItem(LEGACY_SESSION_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Returns a persistent anonymous visitor id stored in localStorage.
 * It is still sent as sessionId to analytics for backward compatibility.
 */
export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") {
    return "";
  }

  try {
    const existingVisitorId = localStorage.getItem(VISITOR_STORAGE_KEY);
    if (existingVisitorId) {
      return existingVisitorId;
    }

    const legacySessionId = readLegacySessionId();
    const visitorId = legacySessionId ?? createVisitorId();
    localStorage.setItem(VISITOR_STORAGE_KEY, visitorId);

    if (legacySessionId) {
      sessionStorage.removeItem(LEGACY_SESSION_STORAGE_KEY);
    }

    return visitorId;
  } catch {
    return createVisitorId();
  }
}
