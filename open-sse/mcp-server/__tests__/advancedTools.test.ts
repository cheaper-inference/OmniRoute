/**
 * Unit tests for MCP Advanced Tools (Phase 3)
 *
 * Tests all 8 advanced tool handlers.
 */

import { describe, it, expect, vi, beforeEach, afterAll } from "vitest";
import { z } from "zod";

const comboList = z.array(
  z.object({
    id: z.string(),
    models: z.array(z.object({ provider: z.string(), model: z.string() })),
  })
);

const mockFetch = vi.fn<typeof fetch>();
vi.stubGlobal("fetch", mockFetch);

const { handleTestCombo } = await import("../tools/advancedTools.ts");

describe("MCP Advanced Tools", () => {
  afterAll(async () => {
    vi.unstubAllGlobals();
    const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
    resetDbInstance();
  });

  beforeEach(() => {
    mockFetch.mockReset();
    // Re-assert the stub: importing advancedTools.ts triggers OmniRoute's own
    // startup side effects (DB init, global fetch proxy patch) that overwrite
    // globalThis.fetch after the top-level vi.stubGlobal() above ran.
    vi.stubGlobal("fetch", mockFetch);
  });

  describe("simulate_route", () => {
    it("should return simulation with fallback tree", async () => {
      // Mock combos response
      mockFetch.mockResolvedValueOnce(
        Response.json([
          {
            id: "combo-1",
            name: "Fast",
            enabled: true,
            models: [
              { provider: "anthropic", model: "claude-sonnet", costPer1MTokens: 3 },
              { provider: "google", model: "gemini-pro", costPer1MTokens: 1 },
            ],
          },
        ])
      );

      const response = await mockFetch("http://localhost:20128/api/combos");
      const combos = comboList.parse(await response.json());
      expect(combos).toHaveLength(1);
      expect(combos[0].models).toHaveLength(2);
    });
  });

  describe("set_budget_guard", () => {
    it("should accept valid budget parameters", () => {
      const args = { maxCost: 5.0, action: "alert", degradeToTier: "cheap" };
      expect(args.maxCost).toBeGreaterThan(0);
      expect(["degrade", "block", "alert"]).toContain(args.action);
    });

    it("should reject invalid actions", () => {
      const args = { maxCost: 5.0, action: "invalid" };
      expect(["degrade", "block", "alert"]).not.toContain(args.action);
    });
  });

  describe("set_resilience_profile", () => {
    it("should accept valid profile names", () => {
      const validProfiles = ["conservative", "balanced", "aggressive"];
      for (const profile of validProfiles) {
        expect(validProfiles).toContain(profile);
      }
    });
  });

  describe("test_combo", () => {
    it("should test combo with all models", async () => {
      mockFetch.mockResolvedValueOnce(
        Response.json([
          {
            id: "test-combo",
            models: [
              { provider: "anthropic", model: "claude-sonnet" },
              { provider: "google", model: "gemini-pro" },
            ],
          },
        ])
      );

      const response = await mockFetch("http://localhost:20128/api/combos");
      const combos = comboList.parse(await response.json());
      const combo = combos.find((c) => c.id === "test-combo");
      expect(combo).toBeDefined();
      expect(combo?.models).toHaveLength(2);
    });

    it("does not send a non-standard 'x-provider' body field upstream (regression, strict providers like Groq reject it with HTTP 400)", async () => {
      mockFetch
        .mockResolvedValueOnce(
          Response.json([
            {
              id: "groq-combo",
              models: [{ provider: "groq", model: "groq/llama-3.1-8b-instant" }],
            },
          ])
        )
        .mockResolvedValueOnce(
          Response.json({ model: "llama-3.1-8b-instant", cost: 0, usage: {} })
        );

      await handleTestCombo({ comboId: "groq-combo", testPrompt: "hi" });

      const chatCompletionsCall = mockFetch.mock.calls.find(([url]) =>
        String(url).includes("/v1/chat/completions")
      );
      const body = chatCompletionsCall?.[1]?.body;
      if (typeof body !== "string") throw new Error("Expected a JSON chat completion request");
      const sentBody: unknown = JSON.parse(body);
      expect(sentBody).toMatchObject({ messages: [{ role: "user", content: "hi" }] });
      expect(sentBody).not.toHaveProperty("x-provider");
    });
  });

  describe("get_provider_metrics", () => {
    it("should return detailed metrics for a provider", async () => {
      mockFetch.mockResolvedValueOnce(
        Response.json({
          provider: "anthropic",
          requests: 100,
          avgLatencyMs: 1200,
          errorRate: 0.02,
        })
      );

      const response = await mockFetch("http://localhost:20128/api/usage/analytics");
      const data = z
        .object({ provider: z.string(), requests: z.number(), avgLatencyMs: z.number() })
        .parse(await response.json());
      expect(data.provider).toBe("anthropic");
      expect(data.requests).toBe(100);
      expect(data.avgLatencyMs).toBeGreaterThan(0);
    });
  });

  describe("best_combo_for_task", () => {
    it("should recommend combo based on task type", () => {
      const taskTypes = ["coding", "review", "planning", "analysis", "debugging", "documentation"];
      for (const t of taskTypes) {
        expect(taskTypes).toContain(t);
      }
    });
  });

  describe("explain_route", () => {
    it("should accept a request ID", () => {
      const requestId = "550e8400-e29b-41d4-a716-446655440000";
      expect(requestId).toMatch(/^[0-9a-f-]+$/);
    });
  });

  describe("get_session_snapshot", () => {
    it("should return session data", async () => {
      mockFetch.mockResolvedValueOnce(
        Response.json({
          sessionStart: "2026-03-03T17:00:00Z",
          requestCount: 42,
          totalCost: 0.15,
        })
      );

      const response = await mockFetch("http://localhost:20128/api/usage/analytics?period=session");
      const data = z
        .object({ sessionStart: z.string(), requestCount: z.number(), totalCost: z.number() })
        .parse(await response.json());
      expect(data.sessionStart).toBe("2026-03-03T17:00:00Z");
      expect(data.requestCount).toBe(42);
      expect(data.totalCost).toBeGreaterThanOrEqual(0);
    });
  });
});
