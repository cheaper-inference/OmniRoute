import { z } from "zod";
import { resolveDataDir } from "../data-dir.mjs";
import { github, ghRequest, type Listing, type Request, type Transport } from "./github.ts";
import { anchor, fenced, type Location } from "./patch.ts";
import { remotePanel, type Remote } from "./panel.ts";
import { storage } from "./store.ts";
import { ensure, hash, oid, ReviewError, type Draft } from "./schema.ts";

type Input = Location & { text: string; revision: string; suggestion?: boolean };
type Event = "comment" | "approve" | "request-changes";
type Change = { request: Request; action: string; draft?: Draft; label?: string };

function reviewRequest(view: Remote, draft: Draft, event: Event): Request {
  const body = draft.suggestion ? fenced(draft.text) : draft.text;
  const { line, side, path, start } = draft;
  const inline = path
    ? {
        comments: [
          {
            path,
            body,
            line,
            side,
            ...(start !== line ? { start_line: start, start_side: side } : {}),
          },
        ],
      }
    : { body };
  return {
    method: "POST",
    path: "repos/" + view.repository + "/pulls/" + view.number + "/reviews",
    body: { commit_id: view.head, event: event.toUpperCase().replace("-", "_"), ...inline },
  };
}

export function openReview(
  repository: string,
  {
    request = ghRequest,
    dataDir = resolveDataDir(),
  }: { request?: Transport; dataDir?: string } = {}
) {
  const hub = github(repository, request);
  const store = storage(hub, dataDir);
  return new ReviewClient(repository, hub, store);
}

class ReviewClient {
  constructor(
    private readonly repository: string,
    private readonly hub: ReturnType<typeof github>,
    private readonly store: ReturnType<typeof storage>
  ) {}
  show(number: number) {
    this.hub.assertUser();
    try {
      const snapshot = this.hub.read(number);
      const view = remotePanel(snapshot);
      this.store.cache(number, snapshot);
      return view;
    } catch (error) {
      if (error instanceof ReviewError && error.code === "owner") throw error;
      const previous = this.store.previous(number);
      if (!previous) throw error;
      return remotePanel(previous, true);
    }
  }
  private fresh(number: number) {
    const view = this.show(number);
    ensure(!view.stale, "staleView");
    return view;
  }

  private change(view: Remote, operation: Change, code?: string) {
    const { number, head, base, id } = view;
    const { action, draft, label } = operation;
    ensure(!this.store.hold(number), "unconfirmed");
    const confirmation = hash([
      1,
      this.store.owner,
      id,
      head,
      base,
      operation,
      view.files,
      view.labels,
    ]).slice(0, 24);
    const preview = {
      account: this.hub.user.login,
      repository: this.repository,
      number,
      head,
      base,
      action,
      label,
      draft,
      confirmation,
    };
    if (!code) return { ...preview, submitted: false };
    ensure(code === confirmation, "confirmation");
    // Persist the intent before dispatch. Absence of a response never authorizes a retry.
    this.store.reserve(number, action, confirmation, head, draft?.id, () => {
      try {
        const response = this.hub.write(operation.request);
        if (draft) {
          const result = z.object({ id: z.number(), commit_id: oid }).parse(response);
          ensure(result.commit_id === head, "changed");
        } else {
          const result = z.array(z.object({ name: z.string() })).parse(response);
          ensure(result.some((v) => v.name === label) === (action === "add"), "changed");
        }
      } catch {
        throw new ReviewError("unconfirmed");
      }
    });
    return { ...preview, submitted: true };
  }

  labels(search: string) {
    this.hub.assertUser();
    return this.hub.labels().filter((row) => row.name.toLowerCase().includes(search.toLowerCase()));
  }

  list(filter: Listing) {
    this.hub.assertUser();
    return this.hub.list(filter, this.store.pins());
  }
  pin(number: number, active: boolean) {
    const view = this.fresh(number);
    this.store.pin(number, view.id, active);
    return { repository: this.repository, number, pinned: active };
  }
  save(number: number, input: Input) {
    const view = this.fresh(number);
    ensure(view.head === input.revision, "changed");
    const suggestion = input.suggestion ?? false;
    ensure((suggestion || input.text.trim().length > 0) && input.text.length <= 60000, "file");
    const selected = anchor(view.files, input, suggestion);
    const content = {
      owner: this.store.owner,
      repository: this.repository,
      number,
      pullId: view.id,
      revision: view.head,
      base: view.base,
      text: input.text,
      suggestion,
      ...selected,
    };
    const draft: Draft = {
      version: 1,
      id: hash(content).slice(0, 24),
      created: new Date().toISOString(),
      ...content,
    };
    this.store.saveDraft(draft);
    return draft;
  }
  drafts(number: number, revision?: string) {
    const view = this.show(number);
    return this.store
      .drafts(number)
      .filter((d) => d.pullId === view.id && d.revision === (revision ?? view.head))
      .map((d) => ({
        ...d,
        outdated: view.stale || view.head !== d.revision || view.base !== d.base,
      }));
  }
  discard(number: number, id: string) {
    this.hub.assertUser();
    this.store.discard(number, id);
    return { discarded: id };
  }
  submit(number: number, id: string, event: Event, confirmation?: string) {
    const view = this.fresh(number);
    ensure(view.canReview, "permission");
    ensure(["comment", "approve", "request-changes"].includes(event), "event");
    if (event !== "comment")
      ensure(!view.isDraft && view.author && view.author !== this.hub.user.login, "permission");
    const draft = this.store.getDraft(number, id);
    ensure(
      draft.pullId === view.id &&
        draft.revision === view.head &&
        draft.base === view.base &&
        draft.anchor === anchor(view.files, draft, draft.suggestion).anchor,
      "changed"
    );
    if (event !== "comment") ensure(!draft.path, "event");
    return this.change(
      view,
      { draft, action: event, request: reviewRequest(view, draft, event) },
      confirmation
    );
  }
  label(number: number, action: "add" | "remove", name: string, confirmation?: string) {
    const view = this.fresh(number);
    ensure(view.canLabel, "permission");
    ensure(action === "add" || action === "remove", "event");
    ensure(
      name !== "." &&
        name !== ".." &&
        this.labels(name).some((row) => row.name === name) &&
        view.labels.includes(name) === (action === "remove"),
      "label"
    );
    const root = "repos/" + this.repository + "/issues/" + number + "/labels";
    const request: Request =
      action === "add"
        ? { method: "POST", path: root, body: { labels: [name] } }
        : { method: "DELETE", path: root + "/" + encodeURIComponent(name) };
    return this.change(view, { action, label: name, request }, confirmation);
  }
  copy(number: number, id: string, revision: string) {
    // Read the current PR without replacing the last panel the user saw.
    this.hub.assertUser();
    const view = remotePanel(this.hub.read(number));
    ensure(view.head === revision, "changed");
    const legacy = !id.startsWith("suggestion:");
    const matches = view.suggestions.filter((row) => (legacy ? row.commentId : row.id) === id);
    ensure(matches.length === 1 && !matches[0].outdated, "anchor");
    if (legacy) {
      const snapshot = this.store.previous(number);
      const prior =
        snapshot && remotePanel(snapshot).suggestions.filter((row) => row.commentId === id);
      if (prior?.length)
        ensure(
          prior.length === 1 && !prior[0].outdated && prior[0].id === matches[0].id,
          "changed"
        );
    }
    return matches[0];
  }
  pending(number: number) {
    this.hub.assertUser();
    return this.store.hold(number);
  }
  resolve(number: number, confirmation: string, outcome: "applied" | "not-applied") {
    this.hub.assertUser();
    ensure(outcome === "applied" || outcome === "not-applied", "event");
    this.store.resolve(number, confirmation, outcome === "applied");
    return { repository: this.repository, number, outcome };
  }
}
