// Generated from packages/ui-extensions/src/index.ts. Do not edit; run the Octonode SDK sync.
import { INPUT_NAME, MAX_DEPTH, MAX_NODES, MAX_TEXT } from "./constants/constants";
import type {
  AppSession,
  UiExtensionErrorMessage,
  UiExtensionRenderMessage,
  UiExtensionTarget,
  UiExtensionTree,
} from "./types";

export { APP_EXTENSION_TARGETS } from "./constants/constants";
export { defineAction, extensionApi, startAction } from "./contributions";
export type {
  ActionApi,
  ActionDefinition,
  AppExtensionTarget,
  ExtensionApi,
  ExtensionContext,
  ExtensionEnvironment,
} from "./contributions.types";

export function validateExtensionMessage(
  value: unknown,
  expectedTarget: UiExtensionTarget,
  expectedVersion: "1" | "2" = "1",
) {
  if (
    !value ||
    typeof value !== "object" ||
    !("octonode" in value) ||
    !("apiVersion" in value) ||
    !("target" in value) ||
    !("type" in value)
  )
    return null;
  const message = value;
  if (
    message.octonode !== "ui-extension" ||
    message.apiVersion !== expectedVersion ||
    message.target !== expectedTarget
  )
    return null;
  if (message.type === "error") {
    if (!("message" in message) || typeof message.message !== "string" || message.message.length > MAX_TEXT)
      return null;
    const error: UiExtensionErrorMessage = {
      octonode: "ui-extension",
      apiVersion: expectedVersion,
      target: expectedTarget,
      type: "error",
      message: message.message,
    };
    return { message: error, inputNames: [] };
  }
  if (message.type !== "render" || !("tree" in message)) return null;
  let count = 0;
  const inputNames: string[] = [];
  const controlIds = new Set<string>();
  const visit = (node: unknown, depth: number): node is UiExtensionTree => {
    if (
      !node ||
      typeof node !== "object" ||
      depth > MAX_DEPTH ||
      ++count > (["node.view", "task.card.badge"].includes(expectedTarget) ? 500 : MAX_NODES) ||
      !("type" in node)
    )
      return false;
    const candidate = node;
    if (candidate.type === "text")
      return "value" in candidate && typeof candidate.value === "string" && candidate.value.length <= MAX_TEXT;
    if (candidate.type === "button" || candidate.type === "text-field") {
      if (
        !("id" in candidate) ||
        typeof candidate.id !== "string" ||
        candidate.id.length > 100 ||
        !candidate.id.trim() ||
        controlIds.has(candidate.id)
      )
        return false;
      controlIds.add(candidate.id);
      return (
        expectedTarget !== "node.inspector.inputs" &&
        !["node.view", "task.card.badge", "table.column.view"].includes(expectedTarget) &&
        "label" in candidate &&
        typeof candidate.label === "string" &&
        candidate.label.trim().length > 0 &&
        candidate.label.length <= 240 &&
        "disabled" in candidate &&
        typeof candidate.disabled === "boolean" &&
        (candidate.type === "button" ||
          ("value" in candidate && typeof candidate.value === "string" && candidate.value.length <= MAX_TEXT))
      );
    }
    if (candidate.type === "input-field") {
      if (expectedTarget !== "node.inspector.inputs") return false;
      if (
        !("name" in candidate) ||
        typeof candidate.name !== "string" ||
        !INPUT_NAME.test(candidate.name) ||
        ("appearance" in candidate &&
          candidate.appearance !== undefined &&
          candidate.appearance !== "single-line" &&
          candidate.appearance !== "multiline")
      )
        return false;
      if (inputNames.includes(candidate.name)) return false;
      inputNames.push(candidate.name);
      return true;
    }
    if (candidate.type === "section") {
      if (!("title" in candidate) || typeof candidate.title !== "string" || candidate.title.length > 240) return false;
    } else if (candidate.type !== "node-form") return false;
    return (
      "children" in candidate &&
      Array.isArray(candidate.children) &&
      candidate.children.every((child) => visit(child, depth + 1))
    );
  };
  if (!visit(message.tree, 0)) return null;
  const render: UiExtensionRenderMessage = {
    octonode: "ui-extension",
    apiVersion: expectedVersion,
    target: expectedTarget,
    type: "render",
    tree: message.tree,
  };
  return { message: render, inputNames: [...new Set(inputNames)] };
}

/** Available only inside an installed app extension. Send this bearer to your own backend for verification. */
export function getAppSession(): AppSession {
  const session = globalThis.__octonodeApp;
  if (!session || session.expiresAt <= Date.now()) throw new Error("App session expired; reopen the app");
  return session;
}

export type { UiExtensionTarget } from "./types";

export type { UiExtensionTree } from "./types";

export type { UiExtensionRenderMessage } from "./types";

export type { UiExtensionErrorMessage } from "./types";

export type { UiExtensionMessage } from "./types";

export type { AppSession } from "./types";

export { UI_EXTENSION_API_VERSION } from "./constants/constants";

export { APP_EXTENSION_API_VERSION } from "./constants/constants";

export { UI_EXTENSION_TARGETS } from "./constants/constants";

export type { EnvironmentValueRecord, GetAppSessionSessionRecord } from "./types";
