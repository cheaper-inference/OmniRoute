import type { EngineInterface, Register, Timer } from "claude-code";
import {
  activityLines,
  identifier,
  label,
  list,
  readReply,
  record,
  rolePatch,
  statusLines,
  supportedRoles,
  tools,
  type Data,
} from "./control";

const command = "omni-orchestrator";
const paneId = "omniroute-orchestrator";
const startDelay = 5_000;

type State = {
  server: string;
  profileId: string;
  sessionId: string;
  bindingId: string;
  profile: Data;
  session: Data;
  activity: Data;
  notice: string;
  failureCount: number;
  epoch: number;
  pending: boolean;
  timer?: Timer;
};

function stop(state: State) {
  state.timer?.cancel();
  state.timer = undefined;
  state.epoch += 1;
}

async function call($: EngineInterface, state: State, name: string, args: Data) {
  let reply;
  try {
    reply = await $.mcp.call(state.server, name, args);
  } catch {
    throw new Error("OmniRoute MCP is unavailable. Check the connection in /mcp.");
  }
  return readReply(reply);
}

async function resetSession($: EngineInterface, state: State) {
  const actual = await $.session.id();
  if (actual === state.sessionId) return;
  state.bindingId = "";
  state.session = {};
  state.activity = {};
  if (state.profileId) {
    const association = await call($, state, tools.bind, {
      profileId: state.profileId,
      sessionId: actual,
    });
    if (association.profileId !== state.profileId) {
      throw new Error("The gateway did not confirm the session association.");
    }
  }
  state.sessionId = actual;
}

async function refresh($: EngineInterface, state: State, epoch = state.epoch) {
  await resetSession($, state);
  const { bindingId, profileId, sessionId } = state;
  const profile = await call($, state, tools.profile, profileId ? { profileId } : {});
  const session = profileId ? await call($, state, tools.activity, { sessionId }) : {};
  const activity =
    bindingId && session.observed === true && session.profileId === profileId
      ? await call($, state, tools.activity, { bindingId, limit: 6 })
      : {};
  if (epoch !== state.epoch || bindingId !== state.bindingId || profileId !== state.profileId)
    return;
  state.profile = profile;
  state.session = session.profileId === profileId ? session : {};
  state.activity = activity;
  state.notice = "";
  state.failureCount = 0;
}

function report(state: State, error: unknown) {
  state.failureCount += 1;
  state.notice = error instanceof Error ? error.message : "OmniRoute controls are unavailable.";
}

function schedule($: EngineInterface, state: State) {
  if (state.timer || state.pending) return;
  const epoch = state.epoch;
  state.timer = $.clock.after(Math.min(60_000, startDelay * 2 ** state.failureCount), () => {
    state.timer = undefined;
    if (epoch === state.epoch) void poll($, state, epoch);
  });
}

async function paneIsVisible($: EngineInterface) {
  try {
    return (await $.ui.panes()).some((pane) => pane.id === paneId && pane.isShown);
  } catch {
    return false;
  }
}

async function poll($: EngineInterface, state: State, epoch: number) {
  state.pending = true;
  try {
    if (epoch !== state.epoch || !(await paneIsVisible($))) return;
    try {
      await refresh($, state, epoch);
    } catch (error) {
      if (epoch === state.epoch) report(state, error);
    }
    if (epoch === state.epoch) $.ui.invalidate("ui.render");
  } catch {
    // A detached surface cannot draw or schedule another refresh.
  } finally {
    state.pending = false;
    if (epoch === state.epoch && (await paneIsVisible($))) schedule($, state);
  }
}

async function selectProfile(
  $: EngineInterface,
  state: State,
  id: string,
  mode: "native" | "gateway"
) {
  if (!identifier(id)) throw new Error("Enter a profile ID shown by status.");
  stop(state);
  const confirmed = await call($, state, tools.profile, { profileId: id });
  const selected = record(confirmed.profile);
  if (selected.profileId !== id || selected.ownerMode !== mode) {
    throw new Error("This profile does not match the selected orchestration owner.");
  }
  const actual = await $.session.id();
  const association = await call($, state, tools.bind, { profileId: id, sessionId: actual });
  if (association.profileId !== id)
    throw new Error("The gateway did not confirm the session association.");
  state.profileId = id;
  state.sessionId = actual;
  state.bindingId = "";
  state.profile = confirmed;
  state.session = {};
  state.activity = {};
  await refresh($, state);
}

async function setEffort($: EngineInterface, state: State, role: string, setting: string) {
  stop(state);
  await resetSession($, state);
  const patch = rolePatch(state.profile, role, setting);
  const confirmed = await call($, state, tools.patch, patch);
  const updated = record(confirmed.profile);
  if (updated.profileId !== state.profileId || !Number.isSafeInteger(updated.revision)) {
    throw new Error("The gateway did not confirm the revision. Reload status before retrying.");
  }
  state.profile = { ...state.profile, ...confirmed };
  state.notice = "";
}

function observedBindings(state: State) {
  return state.session.observed === true
    ? list(state.session.bindings)
        .map(record)
        .filter((entry) => identifier(entry.bindingId))
    : [];
}

function requireBinding(state: State, id: string) {
  if (!identifier(id) || !observedBindings(state).some((entry) => entry.bindingId === id)) {
    throw new Error("Choose an exact prompt binding returned for this verified session.");
  }
  return id;
}

async function selectBinding($: EngineInterface, state: State, id: string) {
  stop(state);
  await refresh($, state);
  const exact = requireBinding(state, id);
  state.activity = await call($, state, tools.activity, { bindingId: exact, limit: 6 });
  state.bindingId = exact;
}

function status(state: State) {
  return [
    ...(state.notice ? [`State may be stale. ${state.notice}`] : []),
    ...statusLines(state.profile, state.session, state.bindingId),
    ...observedBindings(state)
      .slice(0, 8)
      .map((entry) => `Binding ${label(entry.bindingId)} · ${label(entry.boundAt)}`),
  ];
}

async function redraw($: EngineInterface, state: State, action: () => Promise<unknown>) {
  try {
    await action();
  } catch (error) {
    report(state, error);
  }
  $.ui.invalidate("ui.render");
}

export const register: Register = (on, options) => {
  const state: State = {
    server: typeof options?.mcp_server === "string" ? options.mcp_server : "omniroute",
    profileId: "",
    sessionId: "",
    bindingId: "",
    profile: {},
    session: {},
    activity: {},
    notice: "",
    failureCount: 0,
    epoch: 0,
    pending: false,
  };

  on("session.start", async ($, event, next) => {
    await $.command.register({
      name: command,
      immediate: true,
      description: "Open the OmniRoute role profile controls",
      argumentHint:
        "[status | mode <native|gateway> <profile-id> | profile-data <profile-id> | effort <role> <level> | trace <binding-id> | cancel <binding-id>]",
    });
    return next(event);
  });

  on("session.end", (_$, event, next) => {
    stop(state);
    state.sessionId = "";
    state.bindingId = "";
    state.session = {};
    state.activity = {};
    return next(event);
  });

  on("ui.close", { id: paneId }, (_$, event, next) => {
    stop(state);
    return next(event);
  });

  on("command.run", { command }, async ($, event) => {
    const parts = event.args.trim().split(/\s+/).filter(Boolean);
    try {
      if (!parts.length) {
        await refresh($, state).catch((error: unknown) => report(state, error));
        const opened = await $.ui.open({
          id: paneId,
          title: "OmniRoute Orchestrator",
          focus: true,
          closeOnEscape: true,
        });
        return opened.isPlaced ? {} : { text: status(state).join("\n") };
      }
      const [action, arg, value] = parts;
      if (action === "status" && parts.length === 1) {
        await refresh($, state);
        return { text: status(state).join("\n") };
      }
      if (action === "mode" && (arg === "gateway" || arg === "native") && parts.length <= 3) {
        const id = value || state.profileId;
        if (id) await selectProfile($, state, id, arg);
        else await refresh($, state);
        return { text: status(state).join("\n") };
      }
      if (action === "profile-data" && parts.length === 2 && identifier(arg)) {
        const confirmed = await call($, state, tools.profile, { profileId: arg });
        return {
          text: JSON.stringify(
            { profile: confirmed.profile, capabilities: confirmed.capabilities },
            null,
            2
          ),
        };
      }
      if (action === "effort" && parts.length === 3 && arg && value) {
        await setEffort($, state, arg, value);
        return { text: status(state).join("\n") };
      }
      if (action === "trace" && parts.length <= 2) {
        const id = arg || state.bindingId;
        if (id) await selectBinding($, state, id);
        else await refresh($, state);
        return {
          text: [...status(state), ...(id ? activityLines(state.activity) : [])].join("\n"),
        };
      }
      if (action === "cancel" && parts.length === 2 && arg) {
        stop(state);
        await refresh($, state);
        const exact = requireBinding(state, arg);
        await call($, state, tools.cancel, { bindingId: exact });
        if (exact === state.bindingId) await refresh($, state);
        return {
          text: `Cancellation requested for binding ${label(exact)}. Check the gateway trace for its outcome.`,
        };
      }
      return {
        text: "Use status, mode <native|gateway> <profile-id>, profile-data <profile-id>, effort <role> <level>, trace <binding-id>, or cancel <binding-id>.",
        exitCode: 2,
      };
    } catch (error) {
      report(state, error);
      return { text: state.notice, exitCode: 1 };
    } finally {
      $.ui.invalidate("ui.render");
    }
  });

  on("ui.render", { component: "Pane" }, ($, event, next) => {
    if (event.requestId !== paneId) return next(event);
    const { Box, Text, Button, Select } = $.ui.resolve(event);
    schedule($, state);
    const header = status(state)
      .slice(0, 2)
      .map((line) => Text({ children: [line] }));
    const native = record(state.profile.profile).ownerMode === "native";
    const profileRows = supportedRoles(state.profile).map((role) => {
      const setting =
        role.role.reasoningMode === "explicit"
          ? role.role.reasoningEffort
          : role.role.reasoningMode;
      const levels = [
        ...new Set([...role.values, ...role.modes.filter((mode) => mode !== "explicit")]),
      ];
      const description = role.enabled
        ? native
          ? `${label(role.alias)} · ${role.route} · effort from Claude Code`
          : `${role.route} · ${label(setting)}`
        : "disabled";
      return Box({
        key: role.name,
        flexDirection: "column",
        children: [
          Text({ children: [`${role.name} · ${description}`] }),
          ...(role.fallbacks.length
            ? [Text({ children: [`Fallbacks ${role.fallbacks.join(", ")}`] })]
            : []),
          ...(!native && role.enabled && levels.length
            ? [
                Select({
                  key: `effort-${role.name}`,
                  label: `${role.name} effort`,
                  options: levels.map((value) => ({ value, label: value })),
                  ...(typeof setting === "string" && levels.includes(setting)
                    ? { value: setting }
                    : {}),
                  onSelect: (value) =>
                    redraw($, state, () => setEffort($, state, role.name, value)),
                }),
              ]
            : []),
          ...(!native && role.enabled && !role.values.length
            ? [Text({ children: ["No explicit effort is supported across the eligible targets."] })]
            : []),
        ],
      });
    });
    const bindings = observedBindings(state)
      .slice(0, 6)
      .flatMap((entry) => {
        const id = entry.bindingId;
        if (!identifier(id)) return [];
        return [
          Button({
            key: `binding-${id}`,
            label: `Trace ${label(id)}`,
            onPress: () => redraw($, state, () => selectBinding($, state, id)),
          }),
        ];
      });
    const details = state.bindingId
      ? activityLines(state.activity).map((line) => Text({ children: [line] }))
      : [];
    return Box({
      flexDirection: "column",
      children: [
        ...header,
        ...(state.profileId ? profileRows : []),
        ...(state.profileId
          ? [
              Text({
                children: [
                  native
                    ? "Set the main effort with /effort. Update other native efforts in the setup files."
                    : "Role edits apply to future prompt bindings.",
                ],
              }),
            ]
          : []),
        Button({
          key: "refresh",
          label: "Refresh",
          onPress: () => redraw($, state, () => refresh($, state)),
        }),
        ...bindings,
        ...details,
      ],
    });
  });
};
