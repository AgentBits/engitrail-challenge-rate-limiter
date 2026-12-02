import { createHash, timingSafeEqual } from "node:crypto";

/** A tiny in-memory user store. Passwords are kept as SHA-256 hashes (fine for a sample app). */
export class UserStore {
  private readonly users = new Map<string, Buffer>();
  /** How many times a password was checked: tests use it to see what the handler did. */
  checks = 0;

  add(username: string, password: string): void {
    this.users.set(username, hash(password));
  }

  verify(username: string, password: string): boolean {
    this.checks += 1;
    const stored = this.users.get(username);
    const given = hash(password);
    return stored !== undefined && timingSafeEqual(stored, given);
  }
}

const hash = (text: string) => createHash("sha256").update(text).digest();
