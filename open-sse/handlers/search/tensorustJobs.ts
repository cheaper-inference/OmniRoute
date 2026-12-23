/**
 * Explicit public job search. In POST /v1/search use
 * {"provider":"tensorust-jobs","query":"data analyst","provider_options":{"location":"Berlin"}}.
 * Only the two public fields leave the gateway; no token, history, or caller-selected URL.
 */
import { z } from "zod";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";

const term = z
  .string()
  .trim()
  .min(1)
  .max(100)
  .regex(/^\P{Cc}+$/u);
const input = z.object({
  query: term,
  searchType: z.literal("web"),
  providerOptions: z.object({ location: term }).strict(),
  offset: z.literal(0).optional(),
  timeRange: z.literal("any").optional(),
  domainFilter: z.array(z.string()).max(0).optional(),
  country: z.undefined(),
  language: z.undefined(),
});

export function buildTensorustJobsRequest(
  config: SearchProviderConfig,
  params: unknown
): { url: string; init: RequestInit } {
  const parsed = input.safeParse(params);
  if (!parsed.success) {
    throw new Error(
      "Tensorust Jobs needs query and provider_options.location (1–100 characters each), web only, without paging or filters."
    );
  }
  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "public",
        paid: false,
        queries: [{ keywords: parsed.data.query, location: parsed.data.providerOptions.location }],
      }),
    },
  };
}

const text = z.string().trim().max(300);
const sample = z.object({
  source: z.literal("public"),
  paid: z.literal(false),
  asOf: z.iso.datetime(),
  warnings: z.array(z.string()).max(0),
  jobs: z
    .array(
      z.object({
        jobId: z.string().regex(/^[0-9]{5,18}$/),
        title: text.min(1),
        companyName: text,
        location: text,
        salary: text,
        postedDate: z.string().max(32),
      })
    )
    .min(1)
    .max(10),
});

type ResultFactory = (
  provider: string,
  item: {
    title: string;
    url: string;
    snippet: string;
    author?: string;
    published_at?: string;
    source_type: string;
  },
  index: number,
  now: string
) => SearchResult;

export function normalizeTensorustJobs(data: unknown, makeResult: ResultFactory) {
  const parsed = sample.safeParse(data);
  // A denied or malformed sample must not become a cached empty hiring report.
  if (!parsed.success) throw new Error("No usable public job sample from Tensorust");
  const postings = new Map(parsed.data.jobs.map((job) => [job.jobId, job]));
  const results = Array.from(postings.values(), (job, index) =>
    makeResult(
      "tensorust-jobs",
      {
        title: job.title,
        url: "https://www.linkedin.com/jobs/view/" + job.jobId + "/",
        snippet: [job.companyName, job.location, job.salary].filter(Boolean).join(" · "),
        source_type: "job",
        ...(job.companyName ? { author: job.companyName } : {}),
        ...(z.iso.date().safeParse(job.postedDate).success ? { published_at: job.postedDate } : {}),
      },
      index,
      parsed.data.asOf
    )
  );
  return { results, totalResults: null };
}
