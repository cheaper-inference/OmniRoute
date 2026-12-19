import { z } from "zod";
/**
 * Lazily loads the skills registry on first skill tool invocation.
 *
 * The skills registry pulls in the skill executor chain (~50+ MB retained heap),
 * so loading is deferred until needed.
 *
 * @returns {Promise<import("@/lib/skills/registry").SkillRegistry>}
 */
async function getSkillRegistry() {
  return (await import("@/lib/skills/registry")).skillRegistry;
}
/**
 * Lazily loads the skills executor on first skill tool invocation.
 *
 * The skills executor pulls in the memory/embeddings chain (~50+ MB retained heap),
 * so loading is deferred until needed.
 *
 * @returns {Promise<import("@/lib/skills/executor").SkillExecutor>}
 */
async function getSkillExecutor() {
  return (await import("@/lib/skills/executor")).skillExecutor;
}
import { hasMcpHttpAuthContext } from "../httpAuthContext.ts";
import { resolveMcpToolOwnerId } from "../mcpCallerIdentity.ts";
import type { McpToolExtraLike } from "../scopeEnforcement.ts";

/**
 * The owner the skill tools act as. An HTTP request that resolves no caller acts as the shared
 * anonymous MCP owner (the one memory tools use), never as the apiKeyId in its arguments; off HTTP
 * (stdio) that argument still names the owner, as before.
 */
async function resolveSkillOwnerId<T extends string | undefined>(
  extra: McpToolExtraLike | undefined,
  explicit: T
): Promise<string | T> {
  const owner = await resolveMcpToolOwnerId(extra, explicit);
  if (owner) return owner;
  return hasMcpHttpAuthContext() ? "mcp" : explicit;
}

export const SkillListSchema = z.object({
  apiKeyId: z.string().optional(),
  name: z.string().optional(),
  enabled: z.boolean().optional(),
});

export const SkillEnableSchema = z.object({
  apiKeyId: z.string(),
  skillId: z.string(),
  enabled: z.boolean(),
});

export const SkillExecuteSchema = z.object({
  apiKeyId: z.string(),
  skillName: z.string(),
  input: z.record(z.string(), z.unknown()),
  sessionId: z.string().optional(),
});

export const skillTools = {
  omniroute_skills_list: {
    name: "omniroute_skills_list",
    description: "List all registered skills with optional filtering by API key or name",
    scopes: ["read:skills"],
    inputSchema: SkillListSchema,
    handler: async (args: z.infer<typeof SkillListSchema>, extra?: McpToolExtraLike) => {
      const owner = await resolveSkillOwnerId(extra, args.apiKeyId);
      await (await getSkillRegistry()).loadFromDatabase(owner);
      const skills = (await getSkillRegistry()).list(owner);

      let filtered = skills;
      if (args.name) {
        filtered = filtered.filter((s) => s.name.includes(args.name!));
      }
      if (args.enabled !== undefined) {
        filtered = filtered.filter((s) => s.enabled === args.enabled);
      }

      return {
        skills: filtered.map((s) => ({
          id: s.id,
          name: s.name,
          version: s.version,
          description: s.description,
          enabled: s.enabled,
          createdAt: s.createdAt.toISOString(),
        })),
        count: filtered.length,
      };
    },
  },

  omniroute_skills_enable: {
    name: "omniroute_skills_enable",
    description: "Enable or disable a specific skill by ID",
    scopes: ["write:skills"],
    inputSchema: SkillEnableSchema,
    handler: async (args: z.infer<typeof SkillEnableSchema>, extra?: McpToolExtraLike) => {
      const owner = await resolveSkillOwnerId(extra, args.apiKeyId);
      await (await getSkillRegistry()).loadFromDatabase(owner);
      const skill = await (
        await getSkillRegistry()
      ).setEnabledById(args.skillId, owner, args.enabled);
      if (!skill) {
        throw new Error(`Skill not found: ${args.skillId}`);
      }

      return { success: true, skillId: args.skillId, enabled: args.enabled };
    },
  },

  omniroute_skills_execute: {
    name: "omniroute_skills_execute",
    description: "Execute a skill with provided input and return the result",
    scopes: ["execute:skills"],
    inputSchema: SkillExecuteSchema,
    handler: async (args: z.infer<typeof SkillExecuteSchema>, extra?: McpToolExtraLike) => {
      const owner = await resolveSkillOwnerId(extra, args.apiKeyId);
      const execution = await (
        await getSkillExecutor()
      ).execute(args.skillName, args.input, {
        apiKeyId: owner,
        sessionId: args.sessionId,
      });

      return {
        id: execution.id,
        skillId: execution.skillId,
        status: execution.status,
        output: execution.output,
        error: execution.errorMessage,
        duration: execution.durationMs,
        createdAt: execution.createdAt.toISOString(),
      };
    },
  },

  omniroute_skills_executions: {
    name: "omniroute_skills_executions",
    description: "List recent skill execution history",
    scopes: ["read:skills"],
    inputSchema: z.object({
      apiKeyId: z.string().optional(),
      limit: z.number().int().positive().max(100).optional(),
    }),
    handler: async (args: { apiKeyId?: string; limit?: number }, extra?: McpToolExtraLike) => {
      const owner = await resolveSkillOwnerId(extra, args.apiKeyId);
      const executions = (await getSkillExecutor()).listExecutions(owner, args.limit || 50);

      return {
        executions: executions.map((e) => ({
          id: e.id,
          skillId: e.skillId,
          status: e.status,
          duration: e.durationMs,
          error: e.errorMessage,
          createdAt: e.createdAt.toISOString(),
        })),
        count: executions.length,
      };
    },
  },
};
