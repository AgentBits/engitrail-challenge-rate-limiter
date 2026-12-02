import { systemClock, type Clock } from "./clock";

export interface RateLimiterOptions {
  /** The most requests a key can make in a burst. A positive integer. */
  capacity: number;
  /** Tokens added back per second, per key. A positive number; it may be fractional. */
  refillPerSecond: number;
  /** Defaults to the system clock. */
  clock?: Clock;
}

export interface Decision {
  /** Whether this request may go ahead. */
  allowed: boolean;
  /** Whole tokens left for this key after this request. */
  remaining: number;
  /** When `allowed` is false: milliseconds until the next token. Otherwise 0. */
  retryAfterMs: number;
}

/**
 * A token-bucket rate limiter: one bucket per key.
 *
 * TODO (challenge): implement it. See README.md.
 */
export class TokenBucketLimiter {
  constructor(private readonly options: RateLimiterOptions) {}

  /** Takes one token from `key`'s bucket, if there is one. */
  take(key: string): Decision {
    void key;
    void this.options;
    throw new Error("TokenBucketLimiter.take is not implemented yet");
  }
}
