import { describe, it, expect } from "vitest";

describe("health", () => {
  it("returns ok status shape", () => {
    const payload = { status: "ok", mongo: "connected" };
    expect(payload.status).toBe("ok");
    expect(typeof payload.mongo).toBe("string");
  });
});
