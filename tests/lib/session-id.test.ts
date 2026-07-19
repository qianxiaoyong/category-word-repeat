import { describe, expect, it, beforeEach } from "vitest";
import { getOrCreateSessionId } from "@/lib/session-id";

describe("session-id", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it("creates and reuses a persistent visitor id in localStorage", () => {
    const first = getOrCreateSessionId();
    const second = getOrCreateSessionId();

    expect(first).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );
    expect(second).toBe(first);
    expect(localStorage.getItem("category_word_repeat_visitor_id")).toBe(first);
  });

  it("migrates a legacy sessionStorage id into localStorage", () => {
    sessionStorage.setItem(
      "category_word_repeat_session_id",
      "11111111-1111-4111-8111-111111111111"
    );

    const visitorId = getOrCreateSessionId();

    expect(visitorId).toBe("11111111-1111-4111-8111-111111111111");
    expect(localStorage.getItem("category_word_repeat_visitor_id")).toBe(
      visitorId
    );
    expect(
      sessionStorage.getItem("category_word_repeat_session_id")
    ).toBeNull();
  });

  it("falls back when crypto.randomUUID is unavailable", () => {
    const original = crypto.randomUUID;
    // @ts-expect-error simulate insecure HTTP context on mobile LAN
    crypto.randomUUID = undefined;

    localStorage.clear();
    const visitorId = getOrCreateSessionId();

    expect(visitorId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );

    crypto.randomUUID = original;
  });
});
