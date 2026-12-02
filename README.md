# EngiTrail challenge: rate-limit a login endpoint

A practice challenge from the [EngiTrail](https://engitrail.com) catalogue. Interview type: **coding**. Level: **Core**.

## The problem

`POST /login` (in `src/login.ts`) lets anyone guess passwords as fast as they like. Add a
**token-bucket rate limiter** (`src/rate-limiter.ts`) and use it so each client IP gets a small
burst of login attempts that refills slowly over time.

## Constraints

- Implement `TokenBucketLimiter` without new dependencies. Time comes only from the `clock`
  option (default: the system clock), so tests can control it.
- Each key has its own bucket. A bucket starts full (`capacity` tokens) and refills at
  `refillPerSecond`, which may be fractional, never above `capacity`.
- A refused request does not use a token and does not push the wait further out.
- `capacity` must be a positive integer and `refillPerSecond` a positive number; anything else
  throws a `RangeError` from the constructor.
- The login handler limits per client IP when it is given a limiter, and checks the limit
  **before** it looks at the password. Without a limiter it behaves as today.
- Keep the public types in `src/rate-limiter.ts` and `src/login.ts` unchanged.

## Done means

- `take(key)` returns `{ allowed, remaining, retryAfterMs }`: `remaining` is the whole tokens left
  after this request, and `retryAfterMs` is the exact milliseconds until the next token when
  refused (0 when allowed).
- A limited login answers `429` with body `{ "error": "TOO_MANY_ATTEMPTS" }` and a `Retry-After`
  header in whole seconds, rounded up.
- The tests in `challenges/starter/visible/` pass, the existing tests in `test/` still pass, and
  `npm run typecheck` is clean.

## Getting started

```sh
npm ci
npm test            # the starter tests fail until you build the limiter
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
