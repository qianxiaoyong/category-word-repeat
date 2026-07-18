import { describe, expect, it, beforeEach } from "vitest";
import {
  captureSourceFromSearch,
  getStoredSource,
  normalizeSource,
} from "@/lib/source-channel";

describe("source-channel", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("normalizes invalid source to direct", () => {
    expect(normalizeSource("")).toBe("direct");
    expect(normalizeSource("bad source!")).toBe("direct");
    expect(normalizeSource("a".repeat(51))).toBe("direct");
  });

  it("accepts valid source characters", () => {
    expect(normalizeSource("wechat_a")).toBe("wechat_a");
    expect(normalizeSource("WeChat-B_1")).toBe("WeChat-B_1");
  });

  it("stores source from search params", () => {
    captureSourceFromSearch("?source=wechat_b");
    expect(getStoredSource()).toBe("wechat_b");
  });
});
