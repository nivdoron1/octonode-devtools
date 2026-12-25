// Generated from packages/ui-extensions/src/contributions.ts. Do not edit; run the Octonode SDK sync.
import { request } from "./app";
import type {
  ActionApi,
  ActionDefinition,
  AppExtensionTarget,
  ExtensionApi,
  ExtensionEnvironment,
} from "./contributions.types";
import { getAppSession } from ".";

async function hostCommand(command: Parameters<typeof request>[1]): Promise<void> {
  await request("host", command);
}

async function listLayouts(): ReturnType<ExtensionApi["tabs"]["list"]> {
  const layouts = await request("host", { command: "layout.list" });
  if (!Array.isArray(layouts)) throw new Error("Invalid tab layouts");
  return layouts.map((layout: Awaited<ReturnType<typeof request>>) => {
    if (
      !layout ||
      typeof layout !== "object" ||
      !("scope" in layout) ||
      typeof layout.scope !== "string" ||
      !("revision" in layout) ||
      typeof layout.revision !== "string" ||
      !("items" in layout) ||
      !Array.isArray(layout.items)
    )
      throw new Error("Invalid tab layout");
    return {
      scope: layout.scope,
      revision: layout.revision,
      items: layout.items.map((item: Awaited<ReturnType<typeof request>>) => {
        if (!item || typeof item !== "object" || !("id" in item) || typeof item.id !== "string")
          throw new Error("Invalid tab layout item");
        return {
          id: item.id,
          label: "label" in item && typeof item.label === "string" ? item.label : undefined,
          pinned: "pinned" in item && typeof item.pinned === "boolean" ? item.pinned : undefined,
        };
      }),
    };
  });
}

function environment(target: AppExtensionTarget): ExtensionEnvironment {
  getAppSession();
  const value = globalThis.__octonodeExtension;
  if (!value || value.target !== target) throw new Error("Extension target context unavailable");
  return value;
}
export function extensionApi(target: AppExtensionTarget): ExtensionApi {
  const value = environment(target);
  return {
    target,
    context: value.context,
    i18n: { t: (key) => value.translations[key] ?? key },
    ui: {
      openPanel: (id) => hostCommand({ command: "panel.open", id }),
      openAssistant: (suggestion) => hostCommand({ command: "assistant.open", suggestion }),
    },
    git: {
      async readSelectedDiff() {
        const patch = await request("host", { command: "diff.read" });
        if (typeof patch !== "string") throw new Error("Invalid selected diff");
        return patch;
      },
    },
    tabs: {
      undo: (scope, revision) => hostCommand({ command: "layout.undo", scope, revision }),
      list: listLayouts,
      update: (scope, revision, items) => hostCommand({ command: "layout.update", scope, revision, items }),
    },
    edits: { propose: (input) => hostCommand({ command: "edit.propose", ...input }) },
  };
}
export function defineAction(target: AppExtensionTarget, handler: ActionDefinition["handler"]): ActionDefinition {
  return { kind: "action", target, handler };
}
export function startAction(definition: ActionDefinition): void {
  const value = environment(definition.target);
  if (!value.invocationId) throw new Error("Actions require host invocation");
  const controller = new AbortController();
  addEventListener("pagehide", () => controller.abort(), { once: true });
  const api: ActionApi = {
    ...extensionApi(definition.target),
    signal: controller.signal,
    invocationId: value.invocationId,
  };
  parent.postMessage(
    {
      octonode: "ui-extension",
      apiVersion: "2",
      type: "render",
      target: definition.target,
      tree: { type: "node-form", children: [] },
    },
    "*",
  );
  Promise.resolve()
    .then(() => definition.handler(api))
    .then(() => {
      parent.postMessage(
        {
          octonode: "ui-extension",
          apiVersion: "2",
          type: "action-complete",
          target: definition.target,
          invocationId: value.invocationId,
        },
        "*",
      );
    })
    .catch(() => {
      parent.postMessage(
        {
          octonode: "ui-extension",
          apiVersion: "2",
          type: "error",
          target: definition.target,
          message: "Extension action failed",
        },
        "*",
      );
    });
}
