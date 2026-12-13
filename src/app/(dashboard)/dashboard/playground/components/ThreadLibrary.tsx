import { useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";
import Modal from "@/shared/components/Modal";
import {
  approvedPrefix,
  exportHandoff,
  sameOwner,
  visibleTurns,
  type Entry,
} from "@/lib/playground/threadArchive";
import { recent } from "@/lib/playground/threadLibrary";
import type { ChatLibrary } from "../hooks/useChatLibrary";

type Props = { host: ChatLibrary };

function downloadExcerpt(active: Entry, selected: string) {
  const text = exportHandoff(active, selected);
  const url = URL.createObjectURL(new Blob([text], { type: "application/json;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "approved.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function BranchPicker({ host, close }: Props & { close: () => void }) {
  const { active } = host;
  const t = useTranslations("playground.threads");
  useSyncExternalStore(
    active.thread.subscribe,
    active.thread.getSnapshot,
    active.thread.getSnapshot
  );
  // A reply can finish during review. Do not extend the excerpt until
  // the user selects a later message.
  const [anchor, setAnchor] = useState(() => visibleTurns(active).at(-1)?.id ?? "");
  const [failure, setFailure] = useState(false);
  const turns = visibleTurns(active);
  if (!turns.length) return null;
  const selected = turns.some((turn) => turn.id === anchor) ? anchor : "";
  const download = () => {
    try {
      downloadExcerpt(active, selected);
    } catch {
      setFailure(true);
    }
  };
  return (
    <section className="space-y-2 border-t border-border pt-3">
      <Select
        label={t("through")}
        placeholder={t("through")}
        native
        options={turns.map((m, i) => ({
          value: m.id,
          label:
            i +
            1 +
            " · " +
            t(m.role === "assistant" ? "assistant" : "user") +
            " · " +
            m.content.slice(0, 60),
        }))}
        value={selected}
        onChange={(e) => {
          setAnchor(e.target.value);
          setFailure(false);
        }}
      />
      {!!selected && (
        <>
          <p className="text-xs text-text-muted">{t("independent")}</p>
          <Button
            size="sm"
            onClick={() => {
              host.host.fork(selected, t("forkName", { name: active.title.slice(0, 90) }));
              close();
            }}
          >
            {t("fork")}
          </Button>
          <details>
            <summary className="cursor-pointer py-1 text-sm font-medium text-primary focus-visible:outline-2">
              {t("handoff")}
            </summary>
            <p className="text-xs">{t("handoffHelp")}</p>
            <ol className="my-2 max-h-44 space-y-2 overflow-y-auto text-sm">
              {approvedPrefix(active, selected).turns.map((turn) => (
                <li key={turn.id}>
                  <strong>{t(turn.role)}</strong>
                  <p dir="auto" className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                    {turn.text}
                  </p>
                </li>
              ))}
            </ol>
            <Button variant="outline" size="sm" onClick={download}>
              {t("download")}
            </Button>
            {failure && <div role="alert">{t("tooLarge")}</div>}
          </details>
        </>
      )}
    </section>
  );
}

function ConfirmDelete({ host, entry, nextTitle }: Props & { entry: Entry; nextTitle: string }) {
  const { library, host: actions } = host;
  const locked = entry.thread.getSnapshot().loading;
  const children = library.entries.filter((other) => other.parentId === entry.id);
  const t = useTranslations("playground.threads");
  return (
    <div className="space-y-1 text-sm">
      <p>{t("confirmDelete", { name: entry.title })}</p>
      {!!children.length && (
        <p>{t("detach", { names: children.map((child) => child.title).join(", ") })}</p>
      )}
      <Button
        size="sm"
        variant="danger"
        disabled={locked}
        onClick={() => actions.deactivate(entry.id, true, nextTitle)}
      >
        {t("confirm")}
      </Button>
    </div>
  );
}
type ItemProps = Props & { entry: Entry; nextTitle: string; close: () => void };
function LibraryItem({ host, entry, nextTitle, close }: ItemProps) {
  const t = useTranslations("playground.threads");
  const [rename, setRename] = useState(false);
  const [name, setName] = useState(entry.title);
  const [confirm, setConfirm] = useState(false);
  const { host: actions, library, active } = host;
  const locked = entry.thread.getSnapshot().loading;

  const parent = library.entries.find((other) => other.id === entry.parentId);
  return (
    <li className="space-y-1 py-1">
      <div className="flex flex-wrap items-center gap-1">
        {rename ? (
          <Input
            label={t("name")}
            size="sm"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        ) : (
          <Button
            variant={entry.id === active.id ? "secondary" : "ghost"}
            aria-current={entry.id === active.id ? "true" : undefined}
            size="sm"
            className="max-w-full"
            disabled={entry.archived}
            onClick={() => {
              actions.select(entry.id);
              close();
            }}
          >
            <bdi className="truncate">{entry.title}</bdi>
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          disabled={rename && !name.trim()}
          onClick={() => {
            if (rename) actions.patch(entry.id, { title: name.trim() });
            setRename(!rename);
          }}
        >
          {t(rename ? "save" : "rename")}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => actions.patch(entry.id, { pinned: !entry.pinned })}
        >
          {t(entry.pinned ? "unpin" : "pin")}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          disabled={locked}
          onClick={() => {
            if (entry.archived) actions.patch(entry.id, { archived: false });
            else actions.deactivate(entry.id, false, nextTitle);
          }}
        >
          {t(entry.archived ? "restore" : "archive")}
        </Button>
        <Button
          variant="destructive-ghost"
          size="sm"
          disabled={locked}
          onClick={() => setConfirm(!confirm)}
        >
          {t("delete")}
        </Button>
      </div>
      {parent && <p className="text-xs text-text-muted">{t("parent", { name: parent.title })}</p>}
      {confirm && <ConfirmDelete host={host} entry={entry} nextTitle={nextTitle} />}
    </li>
  );
}

function LibraryActions({
  host,
  close,
  nextTitle,
}: Props & { close: () => void; nextTitle: string }) {
  const t = useTranslations("playground.threads");
  const { host: actions, active, opening, busy } = host;
  const [projectName, setProjectName] = useState("");
  const [changing, setChanging] = useState(false);
  return (
    <>
      {" "}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          onClick={() => {
            actions.addChat(nextTitle, active.projectId);
            close();
          }}
        >
          {t("newChat")}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => actions.changeProject("*", { collapsed: true })}
        >
          {t("collapse")}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={opening || busy}
          onClick={() => setChanging(!changing)}
        >
          {t("switch")}
        </Button>
      </div>
      {changing && (
        <div className="space-y-2">
          <p>{t("switchHelp")}</p>
          <Button
            size="sm"
            variant="outline"
            disabled={opening || busy}
            onClick={() => {
              actions.switchAccount(t("number", { number: 1 }));
              close();
            }}
          >
            {t("confirmSwitch")}
          </Button>
        </div>
      )}
      <div className="flex flex-wrap items-end gap-2">
        <Input
          label={t("projectName")}
          size="sm"
          value={projectName}
          maxLength={120}
          onChange={(e) => setProjectName(e.target.value)}
        />
        <Button
          size="sm"
          variant="outline"
          disabled={!projectName.trim()}
          onClick={() => {
            actions.addProject(projectName.trim(), nextTitle);
            close();
          }}
        >
          {t("addProject")}
        </Button>
      </div>
    </>
  );
}
function SaveSection({ host }: Props) {
  const t = useTranslations("playground.threads");
  const { host: actions, enabled, opening, canSave } = host;
  const [confirm, setConfirm] = useState(false);
  return (
    <section className="space-y-2 border-t border-border pt-3">
      <h3 className="ci-heading" data-size="sm">
        {t(enabled ? "saved" : "memory")}
      </h3>
      <p>{t("location")}</p>
      {!canSave && <p>{t("pinHelp")}</p>}
      {enabled ? (
        <Button size="sm" variant="outline" disabled={opening} onClick={() => setConfirm(!confirm)}>
          {t("remove")}
        </Button>
      ) : (
        <Button
          size="sm"
          variant="outline"
          disabled={opening || !canSave}
          onClick={() => void actions.open()}
        >
          {t("enable")}
        </Button>
      )}
      {confirm && enabled && (
        <div className="space-y-1">
          <p>{t("removeHelp")}</p>
          <Button
            size="sm"
            variant="danger"
            disabled={opening}
            onClick={() => void actions.forget()}
          >
            {t("confirmRemove")}
          </Button>
        </div>
      )}
    </section>
  );
}
function LibraryContents({ host, close }: Props & { close: () => void }) {
  const t = useTranslations("playground.threads");
  const { library, host: actions, active } = host;
  const account = active.thread.getSnapshot().selection;
  const entries = recent(
    library.entries.filter((row) => sameOwner(row.thread.getSnapshot().selection, account))
  );
  const nextTitle = t("number", { number: library.entries.length + 1 });
  return (
    <div className="space-y-4 text-sm">
      <LibraryActions host={host} close={close} nextTitle={nextTitle} />
      {library.projects.map((project) => {
        const group = entries.filter((row) => row.projectId === project.id);
        if (!group.length) return null;
        return (
          <section key={project.id} className="border-t border-border pt-2">
            <Button
              size="sm"
              variant="ghost"
              aria-expanded={!project.collapsed}
              onClick={() => actions.changeProject(project.id, { collapsed: !project.collapsed })}
            >
              <bdi>{project.name}</bdi> · {group.length}
            </Button>
            {!project.collapsed && (
              <ul>
                {group.map((row) => (
                  <LibraryItem
                    host={host}
                    key={row.id}
                    entry={row}
                    close={close}
                    nextTitle={nextTitle}
                  />
                ))}
              </ul>
            )}
          </section>
        );
      })}
      <BranchPicker key={active.id} host={host} close={close} />
      <SaveSection host={host} />
      {host.issue && <p role="alert">{t(host.issue)}</p>}
    </div>
  );
}

export default function ThreadLibrary({ host }: Props) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("playground.threads");
  const { active, issue, enabled } = host;
  const close = () => setOpen(false);
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-1 text-xs">
        <Button size="sm" variant="outline" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          {t("chats")}
        </Button>
        <bdi className="min-w-0 flex-1 truncate font-medium">{active.title}</bdi>
        <span className="text-text-muted">{t(enabled ? "saved" : "memory")}</span>
        {(issue || active.recovered) && (
          <p role="status" className="w-full">
            {t(issue ?? active.recovered!)}
          </p>
        )}
      </div>
      <Modal isOpen={open} onClose={close} title={t("title")} size="lg">
        {open && <LibraryContents host={host} close={close} />}
      </Modal>
    </>
  );
}
