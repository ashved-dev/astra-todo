// @vitest-environment node

import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/server/app";

describe("health endpoint", () => {
  it("returns an ok response", async () => {
    const response = await request(createApp()).get("/api/health").expect(200);

    expect(response.body).toEqual({
      status: "ok",
      service: "todoist2"
    });
  });
});
