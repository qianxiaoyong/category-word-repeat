import { describe, expect, it, beforeEach } from "vitest";
import { getOrCreateSessionId } from "@/lib/session-id";

describe("session-id", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("creates and reuses a uuid session id", () => {
    const first = getOrCreateSessionId();
    const second = getOrCreateSessionId();

    expect(first).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );
    expect(second).toBe(first);
  });

  it("falls back when crypto.randomUUID is unavailable", () => {
    const original = crypto.randomUUID;
    // @ts-expect-error simulate insecure HTTP context on mobile LAN
    crypto.randomUUID = undefined;

    sessionStorage.clear();
    const sessionId = getOrCreateSessionId();

    expect(sessionId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );

    crypto.randomUUID = original;
  });
});
