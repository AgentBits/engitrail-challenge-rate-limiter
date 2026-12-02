import { describe, expect, it } from "vitest";
import { createLoginHandler } from "../src/login";
import { UserStore } from "../src/users";

describe("login without a limiter", () => {
  const users = new UserStore();
  users.add("ada", "correct horse");
  const login = createLoginHandler({ users });

  it("accepts the right password", () => {
    expect(login({ ip: "10.0.0.1", username: "ada", password: "correct horse" })).toEqual({
      status: 200,
      headers: {},
      body: { ok: true },
    });
  });

  it("refuses a wrong password or an unknown user", () => {
    expect(login({ ip: "10.0.0.1", username: "ada", password: "nope" }).status).toBe(401);
    expect(login({ ip: "10.0.0.1", username: "bob", password: "x" }).status).toBe(401);
  });
});
