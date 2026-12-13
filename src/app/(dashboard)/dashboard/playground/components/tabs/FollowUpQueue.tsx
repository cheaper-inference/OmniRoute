import ChatComposer from "../ChatComposer";
import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import type { ChatThread, ChatSnapshot, FollowUp } from "@/lib/playground/chatThread";
import { queueAccounts, type QueueAccounts } from "@/lib/playground/queueScope";
import type { useFollowUps } from "../../hooks/useFollowUps";
import Button from "@/shared/components/Button";
import Textarea from "@/shared/components/Textarea";
import Select from "@/shared/components/Select";

type Props = { thread: ChatThread; state: ChatSnapshot; actions: ReturnType<typeof useFollowUps> };

function PinnedAccount({ thread, state, actions: { selected } }: Props) {
  const t = useTranslations("playground.followUps");
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span>
        {selected
          ? t("pinned", { name: state.selectedName ?? selected.connectionId })
          : t("changed")}
      </span>
      {!state.libraryBound && (
        <Button
          size="sm"
          variant="ghost"
          disabled={state.loading || !!state.queue.length || !!state.messages.length}
          onClick={() => thread.update({ selection: undefined, selectedName: undefined })}
        >
          {t("unpin")}
        </Button>
      )}
    </div>
  );
}

function AccountPicker(props: Props) {
  const {
    thread,
    state,
    actions: { provider, supported },
  } = props;

  const t = useTranslations("playground.followUps");
  const [options, setOptions] = useState<QueueAccounts | null>(null);
  const [pending, setPending] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  if (state.selection) return <PinnedAccount {...props} />;
  if (!supported) return <span className="text-xs">{t("unsupported")}</span>;
  if (state.messages.length) return <span className="text-xs">{t("newChat")}</span>;
  const choose = async () => {
    setPending(true);
    try {
      const data = await queueAccounts(provider);
      if (data.provider !== provider || !data.accounts.some((row) => row.available)) {
        setUnavailable(true);
        return;
      }
      setOptions(data);
      setUnavailable(false);
    } catch {
      setUnavailable(true);
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      {options?.provider === provider ? (
        <Select
          native
          compact
          nativeSize="sm"
          label={t("account")}
          value=""
          placeholder={t("choose")}
          disabled={state.loading || pending || !!state.messages.length}
          options={options.accounts.map((a) => ({
            value: a.connectionId,
            label: a.name,
            disabled: !a.available,
          }))}
          onChange={(event) => {
            const account = options.accounts.find(
              (row) => row.connectionId === event.target.value && row.available
            );
            if (!account) return;
            thread.update({
              selectedName: account.name,
              selection: {
                connectionId: account.connectionId,
                accountId: account.accountId,
                ownerId: options.ownerId,
                provider,
                projectId: state.id,
                profileId: "playground",
                context: thread.context(),
              },
            });
          }}
        />
      ) : (
        <Button
          size="sm"
          variant="outline"
          disabled={state.loading || pending || !!state.messages.length}
          onClick={() => void choose()}
        >
          {t("choose")}
        </Button>
      )}
      {unavailable && <span role="alert">{t("unavailable")}</span>}
    </div>
  );
}

type QueueRow = { item: FollowUp; index: number; thread: ChatThread; state: ChatSnapshot };
function MoveControls({ item, index, thread, state }: QueueRow) {
  const t = useTranslations("playground.followUps");
  return (
    <>
      {item.status === "unsent" &&
        ([-1, 1] as const).map((offset) => (
          <Button
            key={offset}
            size="sm"
            variant="ghost"
            disabled={state.queue[index + offset]?.status !== "unsent"}
            onClick={() => thread.move(item.id, offset)}
          >
            {t(offset === -1 ? "up" : "down")}
          </Button>
        ))}
    </>
  );
}
function QueueItem({ item, index, thread, state }: QueueRow) {
  const t = useTranslations("playground.followUps");
  const editing = state.editing?.id === item.id;
  const text = editing ? state.editing!.text : item.text;
  const locked = item.status === "sending" || item.status === "acknowledged";
  const editable = item.status === "unsent" || item.status === "failed";
  const label = t("entry", { number: item.sequence });
  if (locked && state.messages.some((m) => m.id === item.id))
    return (
      <li role="status">
        {label} · {t(item.status)}
      </li>
    );
  return (
    <li className="space-y-1 border-t border-border py-2">
      <p className="font-medium">
        {label} · {t(item.status)}
      </p>
      {editing ? (
        <Textarea
          value={text}
          onChange={(e) => thread.update({ editing: { id: item.id, text: e.target.value } })}
          aria-label={label}
          rows={2}
          dir="auto"
        />
      ) : (
        <p className="whitespace-pre-wrap [overflow-wrap:anywhere]" dir="auto">
          {item.text}
        </p>
      )}
      <div className="flex flex-wrap gap-1">
        {editable &&
          (editing ? (
            <Button
              size="sm"
              disabled={!text.trim()}
              onClick={() => {
                thread.edit(item.id, text);
              }}
            >
              {t(item.scope.context === thread.context() ? "save" : "reviewSettings")}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              disabled={!!state.editing}
              onClick={() => {
                thread.update({ suspended: true, editing: { id: item.id, text: item.text } });
              }}
            >
              {t("edit")}
            </Button>
          ))}
        <MoveControls item={item} index={index} thread={thread} state={state} />
        <Button
          size="sm"
          variant="ghost"
          disabled={locked || (state.loading && item.status === "waiting")}
          onClick={() => thread.withdraw(item.id)}
        >
          {editable ? t("withdraw") : t("dismiss")}
        </Button>
      </div>
    </li>
  );
}

function QueueRows({ thread, state, actions }: Props) {
  const t = useTranslations("playground.followUps");
  const { queue, loading, suspended } = state;
  return (
    <section aria-label={t("title")} className="max-h-64 space-y-1 overflow-y-auto text-xs">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <strong>
          {t("title")} · {queue.length}
        </strong>
        {suspended && (
          <Button
            variant="outline"
            size="sm"
            disabled={
              loading || !!state.editing || queue[0].status !== "unsent" || !actions.selected
            }
            onClick={actions.resume}
          >
            {t("resume")}
          </Button>
        )}
      </div>
      <ol>
        {queue.map((item, index) => (
          <QueueItem key={item.id} item={item} index={index} thread={thread} state={state} />
        ))}
      </ol>
    </section>
  );
}
export default function FollowUpQueue(props: Props) {
  const { thread, state, actions } = props;
  const t = useTranslations("playground.followUps");
  const tc = useTranslations("playground");
  const help = useId();
  const { draft, queue, loading } = state;
  const queueReady = !!actions.selected && !!draft.trim();
  return (
    <div className="max-h-[72%] shrink-0 space-y-2 overflow-y-auto border-t border-border bg-bg-alt p-3 text-sm [overflow-wrap:anywhere]">
      {!!queue.length && <QueueRows {...props} />}
      <ChatComposer
        thread={thread}
        state={state}
        help={help}
        submit={() => {
          if (loading || queue.length) actions.enqueue();
          else actions.sendNow();
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <AccountPicker key={actions.provider} {...props} />
        <div className="flex flex-wrap gap-1">
          <Button size="sm" variant="ghost" disabled aria-describedby={help}>
            {t("steer")}
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={!queueReady}
            aria-describedby={help}
            onClick={actions.enqueue}
          >
            {t("queue")}
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={!loading}
            aria-describedby={help}
            icon="stop"
            onClick={() => thread.stop()}
          >
            {tc("stop")}
          </Button>
          <Button
            size="sm"
            disabled={
              loading || !!queue.length || !draft.trim() || (!!state.selection && !actions.selected)
            }
            icon="send"
            aria-describedby={help}
            onClick={actions.sendNow}
          >
            {tc("send")}
          </Button>
        </div>
      </div>
      <p id={help} className="text-xs text-text-muted">
        {actions.supported && (actions.selected ? t("cost") : t("requirement"))} {t("http")}
      </p>
    </div>
  );
}
