import { describe, expect, it } from "vitest";
import { createLoginHandler } from "../../../src/login";
import { TokenBucketLimiter } from "../../../src/rate-limiter";
import { UserStore } from "../../../src/users";

describe("login with a limiter", () => {
  it("answers 429 with Retry-After once an IP has used its attempts", () => {
    let now = 0;
    const users = new UserStore();
    users.add("ada", "correct horse");
    const limiter = new TokenBucketLimiter({
      capacity: 2,
      refillPerSecond: 0.5,
      clock: { now: () => now },
    });
    const login = createLoginHandler({ users, limiter });
    const attempt = { ip: "10.0.0.9", username: "ada", password: "wrong" };

    expect(login(attempt).status).toBe(401);
    expect(login(attempt).status).toBe(401);
    const limited = login(attempt);
    expect(limited.status).toBe(429);
    expect(limited.body).toEqual({ error: "TOO_MANY_ATTEMPTS" });
    expect(limited.headers["Retry-After"]).toBe("2");

    now += 2000;
    expect(login({ ...attempt, password: "correct horse" }).status).toBe(200);
  });
});
