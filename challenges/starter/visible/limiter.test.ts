import { describe, expect, it } from "vitest";
import { TokenBucketLimiter } from "../../../src/rate-limiter";

/** A clock the test moves by hand. */
const fakeClock = (start = 0) => {
  let now = start;
  return { now: () => now, advance: (ms: number) => void (now += ms) };
};

describe("TokenBucketLimiter", () => {
  it("allows a burst up to capacity, then refuses", () => {
    const clock = fakeClock();
    const limiter = new TokenBucketLimiter({ capacity: 3, refillPerSecond: 1, clock });
    expect(limiter.take("ip-1")).toEqual({ allowed: true, remaining: 2, retryAfterMs: 0 });
    expect(limiter.take("ip-1")).toEqual({ allowed: true, remaining: 1, retryAfterMs: 0 });
    expect(limiter.take("ip-1")).toEqual({ allowed: true, remaining: 0, retryAfterMs: 0 });
    const refused = limiter.take("ip-1");
    expect(refused.allowed).toBe(false);
    expect(refused.remaining).toBe(0);
    expect(refused.retryAfterMs).toBeGreaterThan(0);
  });

  it("refills tokens as time passes", () => {
    const clock = fakeClock();
    const limiter = new TokenBucketLimiter({ capacity: 2, refillPerSecond: 1, clock });
    limiter.take("ip-1");
    limiter.take("ip-1");
    expect(limiter.take("ip-1").allowed).toBe(false);
    clock.advance(1000);
    expect(limiter.take("ip-1").allowed).toBe(true);
    expect(limiter.take("ip-1").allowed).toBe(false);
  });
});
