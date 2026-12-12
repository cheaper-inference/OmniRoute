import type { ConfigState } from "@/app/(dashboard)/dashboard/playground/components/StudioConfigPane";
import { hasPendingWork, type ChatScope, type ChatSnapshot } from "./chatThread";
import {
  createLibrary,
  forkEntry,
  newEntry,
  sameOwner,
  serializeLibrary,
  restoreLibrary,
  type Library,
  type Entry,
} from "./threadArchive";
import { acquireLease, archiveLog, openVault, savedProviders, type Vault } from "./threadStorage";
import { queueAccounts, accountAvailable, accountState } from "./queueScope";

export type LibraryIssue = "busy" | "unavailable" | "review" | "signedOut" | "paused";
type Session = {
  vault: Vault;
  release: () => void;
  scope: ChatScope;
  writing: Promise<void>;
  dirty: boolean;
  closed: boolean;
};
type Snapshot = {
  library: Library;
  active: Entry;
  busy: boolean;
  canSave: boolean;
  enabled: boolean;
  opening: boolean;
  issue?: LibraryIssue;
};

const activeEntry = (library: Library) =>
  library.entries.find((entry) => entry.id === library.activeId)!;
export function recent(entries: Entry[]) {
  return [...entries].sort(
    (left, right) => Number(right.pinned) - Number(left.pinned) || right.updatedAt - left.updatedAt
  );
}

function changedView(previous: ChatSnapshot, next: ChatSnapshot, entry: Entry) {
  if (next.loading || previous.id !== next.id) entry.recovered = undefined;
  return (
    previous.id !== next.id ||
    previous.selection !== next.selection ||
    previous.loading !== next.loading
  );
}
function messageCheckpoint(previous: ChatSnapshot, next: ChatSnapshot) {
  return (
    previous.messages.length !== next.messages.length ||
    previous.draft !== next.draft ||
    previous.queue !== next.queue
  );
}
const lastLibrary = "omniroute:playground:active";
class ThreadLibraryHost {
  private library: Library;
  private session?: Session;
  private issue?: LibraryIssue;
  private opening = false;
  private version = 0;
  private checking = 0;
  private disposed = false;
  private unwatch: Array<() => void> = [];
  private listeners = new Set<() => void>();
  private state: Snapshot;
  constructor(
    private defaults: ConfigState,
    private title: string,
    private projectName: string
  ) {
    this.library = createLibrary(defaults, title, undefined, projectName);
    this.state = this.view();
  }
  private active() {
    return activeEntry(this.library);
  }
  private current() {
    return this.active().thread.getSnapshot().selection;
  }
  private busy() {
    return this.library.entries.some((row) => hasPendingWork(row.thread.getSnapshot()));
  }
  private view(): Snapshot {
    return {
      library: this.library,
      active: this.active(),
      busy: this.busy(),
      canSave: !!this.current(),
      enabled: !!this.session,
      opening: this.opening,
      issue: this.issue,
    };
  }
  private emit() {
    this.state = this.view();
    for (const listener of this.listeners) listener();
  }
  private release() {
    const previous = this.session;
    this.session = undefined;
    if (previous) {
      previous.closed = true;
      void previous.writing.finally(previous.release);
    }
  }
  private save() {
    const owner = this.session;
    if (!owner || owner.closed || owner.dirty) return;
    if (!sameOwner(this.current(), owner.scope)) {
      this.release();
      this.issue = "signedOut";
      this.emit();
      return;
    }
    owner.dirty = true;
    // Coalesce updates that arrive during encryption. Never race revisions or start a model.
    owner.writing = owner.writing
      .then(async () => {
        if (owner.closed) return;
        owner.dirty = false;
        await owner.vault.write(serializeLibrary(this.library, this.defaults));
      })
      .catch(() => {
        if (owner === this.session) {
          this.issue = "unavailable";
          archiveLog("error", "unavailable");
          this.emit();
        }
      });
  }
  private watch() {
    this.unwatch.forEach((unsub) => unsub());
    this.unwatch = this.library.entries.map((entry) => {
      if (!!entry.thread.getSnapshot().libraryBound !== !!this.session)
        entry.thread.update({ libraryBound: !!this.session });
      let previous = entry.thread.getSnapshot();
      let checkpoint = 0;
      return entry.thread.subscribe(() => {
        const next = entry.thread.getSnapshot();
        if (
          previous.messages !== next.messages ||
          previous.draft !== next.draft ||
          previous.queue !== next.queue
        )
          entry.updatedAt = Date.now();
        if (
          previous.selection !== next.selection &&
          next.selection &&
          next.selection.projectId !== entry.projectId
        ) {
          previous = next;
          entry.thread.update({ selection: { ...next.selection, projectId: entry.projectId } });
          return;
        }
        const changed = changedView(previous, next, entry);
        const urgent = messageCheckpoint(previous, next);
        previous = next;
        if (!next.loading || changed || urgent || Date.now() - checkpoint > 700) {
          checkpoint = Date.now();
          this.save();
        }
        if (changed || this.busy() !== this.state.busy) this.emit();
      });
    });
  }
  private commit(next: Library) {
    this.version++;
    this.library = next;
    this.watch();
    this.save();
    this.emit();
  }
  patch(
    id: string,
    changes: Partial<Pick<Entry, "title" | "pinned" | "archived" | "config" | "recovered">>
  ) {
    this.commit({
      ...this.library,
      entries: this.library.entries.map((row) => (row.id === id ? { ...row, ...changes } : row)),
    });
  }
  private add(entry: Entry, projects = this.library.projects) {
    this.commit({
      ...this.library,
      entries: [...this.library.entries, entry],
      activeId: entry.id,
      projects,
    });
  }
  private nextEntry(name: string, projectId: string) {
    const created = newEntry(this.active().config, name, projectId, this.current());
    created.thread.update({ selectedName: this.active().thread.getSnapshot().selectedName });
    return created;
  }
  deactivate(id: string, remove: boolean, name: string) {
    const target = this.library.entries.find((row) => row.id === id);
    if (!target || target.thread.getSnapshot().loading) return;
    const entries: Entry[] = this.library.entries
      .filter((row) => !remove || row.id !== id)
      .map((row) => {
        if (!remove && row.id === id) return { ...row, archived: true };
        if (remove && row.parentId === id)
          return { ...row, parentId: undefined, anchorId: undefined };
        return row;
      });
    const sibling = recent(entries).find(
      (row) => !row.archived && sameOwner(row.thread.getSnapshot().selection, this.current())
    );
    if (!sibling) entries.push(this.nextEntry(name, target.projectId));
    const activeId =
      this.library.activeId === id ? (sibling?.id ?? entries.at(-1)!.id) : this.library.activeId;
    this.commit({ ...this.library, entries, activeId });
  }
  changeProject(id: string, changes: { name?: string; collapsed?: boolean }) {
    this.commit({
      ...this.library,
      projects: this.library.projects.map((project) =>
        project.id === id || id === "*" ? { ...project, ...changes } : project
      ),
    });
  }
  private occupied() {
    return (
      this.busy() ||
      this.library.entries.some((entry) => entry.thread.getSnapshot().messages.length > 0)
    );
  }
  private openingGuard(automatic: boolean) {
    const thread = this.active().thread;
    const selection = this.current();
    const version = this.version;
    return () =>
      !this.disposed &&
      !this.session &&
      this.active().thread === thread &&
      this.current() === selection &&
      (automatic ? !this.occupied() && !selection : this.version === version);
  }
  private load(old: unknown, scope: ChatScope, automatic: boolean, alias?: string) {
    if (!automatic && this.occupied()) {
      this.issue = "review";
      return false;
    }
    const restored = restoreLibrary(old, this.defaults, scope);
    if (automatic && activeEntry(restored).recovered === "draft") {
      this.issue = "review";
      return false;
    }
    for (const row of restored.entries) row.thread.update({ selectedName: alias });
    this.library = restored;
    this.watch();
    return true;
  }
  private async connect(
    scope: ChatScope,
    automatic: boolean,
    current: () => boolean,
    alias?: string
  ) {
    if (!current()) return false;
    const vault = await openVault(localStorage, scope);
    if (
      automatic &&
      (localStorage.getItem(lastLibrary) !== vault.key || localStorage.getItem(vault.key) === null)
    )
      return false;
    if (!navigator.locks) throw Error("Browser locks unavailable.");
    const unlock = await acquireLease(navigator.locks, vault.key);
    if (!unlock) {
      this.issue = "busy";
      archiveLog("warn", "busy");
      return true;
    }
    try {
      const old = await vault.read();
      if (!current()) return false;
      if (old && !this.load(old, scope, automatic, alias)) return true;
      localStorage.setItem(lastLibrary, vault.key);
      this.session = {
        vault,
        scope,
        release: unlock,
        closed: false,
        dirty: false,
        writing: Promise.resolve(),
      };
      this.watch();
      if (!old) this.save();
      archiveLog("info", "opened");
      return true;
    } finally {
      if (this.session?.release !== unlock) unlock();
    }
  }
  async open(automatic = false) {
    if (this.opening || this.session || this.disposed) return;
    const current = this.openingGuard(automatic);
    this.opening = true;
    this.issue = undefined;
    this.emit();
    try {
      if (!automatic) {
        const scope = this.current();
        if (!scope || !(await accountAvailable(scope, new AbortController().signal)))
          throw Error("Account unavailable.");
        await this.connect(scope, false, current, this.active().thread.getSnapshot().selectedName);
        return;
      }
      // Only opted-in providers get a local metadata check, never a generation request.
      for (const provider of savedProviders(localStorage)) {
        const data = await queueAccounts(provider);
        for (const row of data.accounts) {
          if (!row.available) continue;
          if (
            await this.connect(
              {
                ownerId: data.ownerId,
                accountId: row.accountId,
                connectionId: row.connectionId,
                provider,
                profileId: "playground",
                projectId: "",
                context: "",
              },
              true,
              current,
              row.name
            )
          )
            return;
        }
      }
    } catch {
      this.issue = "unavailable";
      archiveLog("warn", "unavailable");
    } finally {
      this.opening = false;
      this.emit();
    }
  }
  async forget() {
    const owner = this.session;
    if (!owner || this.opening) return;
    // Refuse new checkpoints before awaiting the last accepted write. The lease stays held through deletion.
    owner.closed = true;
    this.opening = true;
    this.emit();
    try {
      await owner.writing;
      if (this.session !== owner) return;
      await owner.vault.remove();
      this.release();
      this.watch();
      this.issue = undefined;
      if (localStorage.getItem(lastLibrary) === owner.vault.key)
        localStorage.removeItem(lastLibrary);
    } catch {
      if (this.session === owner) {
        owner.closed = false;
        owner.dirty = false;
        this.save();
      }
      this.issue = "unavailable";
    } finally {
      this.opening = false;
      this.emit();
    }
  }
  private recheck = async () => {
    const owner = this.session;
    if (!owner || owner.closed || document.hidden) return;
    const attempt = ++this.checking;
    const state = await accountState(owner.scope, new AbortController().signal);
    if (this.session !== owner || owner.closed || attempt !== this.checking) return;
    if (state === "invalid") {
      this.release();
      for (const entry of this.library.entries) entry.thread.stop();
      this.issue = "signedOut";
      this.commit(createLibrary(this.defaults, this.title, undefined, this.projectName));
      return;
    }
    if (state === "unavailable") {
      for (const entry of this.library.entries) entry.thread.update({ suspended: true });
      this.issue = "paused";
    } else if (this.issue === "paused") this.issue = undefined;
    this.emit();
  };
  attach() {
    this.disposed = false;
    this.watch();
    document.addEventListener("visibilitychange", this.recheck);
    queueMicrotask(() => {
      if (!this.disposed) void this.open(true);
    });
    return () => {
      this.disposed = true;
      this.version++;
      this.unwatch.forEach((unsub) => unsub());
      document.removeEventListener("visibilitychange", this.recheck);
      this.release();
    };
  }
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };
  getSnapshot = () => this.state;
  select(id: string) {
    const chosen = this.library.entries.find((row) => row.id === id);
    if (
      !chosen ||
      chosen.archived ||
      !sameOwner(chosen.thread.getSnapshot().selection, this.current())
    )
      return;
    chosen.updatedAt = Date.now();
    this.commit({ ...this.library, activeId: id });
  }
  addChat(name: string, projectId: string) {
    this.add(this.nextEntry(name, projectId));
  }
  addProject(name: string, chatName: string) {
    const project = { id: crypto.randomUUID(), name, collapsed: false };
    this.add(this.nextEntry(chatName, project.id), [...this.library.projects, project]);
  }
  fork(anchorId: string, name: string) {
    this.add(forkEntry(this.active(), anchorId, name));
  }
  switchAccount(name: string) {
    if (this.opening || this.busy()) return;
    if (this.session && localStorage.getItem(lastLibrary) === this.session.vault.key)
      localStorage.removeItem(lastLibrary);
    this.release();
    this.issue = undefined;
    this.commit(createLibrary(this.defaults, name, undefined, this.projectName));
  }
}
export function createThreadLibrary(defaults: ConfigState, title: string, projectName: string) {
  return new ThreadLibraryHost(defaults, title, projectName);
}
