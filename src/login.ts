import type { TokenBucketLimiter } from "./rate-limiter";
import type { UserStore } from "./users";

export interface LoginRequest {
  /** The client's IP address. */
  ip: string;
  username: string;
  password: string;
}

export interface LoginResponse {
  status: 200 | 401 | 429;
  headers: Record<string, string>;
  body: { ok: true } | { error: "INVALID_CREDENTIALS" | "TOO_MANY_ATTEMPTS" };
}

export interface LoginDeps {
  users: UserStore;
  /** When given, login attempts are rate limited per client IP. */
  limiter?: TokenBucketLimiter;
}

/** POST /login, without the HTTP framework around it. */
export function createLoginHandler(deps: LoginDeps) {
  return (request: LoginRequest): LoginResponse => {
    // TODO (challenge): rate limit attempts per client IP when deps.limiter is set.
    if (deps.users.verify(request.username, request.password))
      return { status: 200, headers: {}, body: { ok: true } };
    return { status: 401, headers: {}, body: { error: "INVALID_CREDENTIALS" } };
  };
}
