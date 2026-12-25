// Generated from packages/ui-extensions/src/app/index.ts. Do not edit; run the Octonode SDK sync.
import { UI_EXTENSION_API_VERSION } from "../constants";
import { getAppSession } from "..";
import { APP_BRIDGE_ORIGIN, INDEX_RETRY_INTERVAL_MS, INDEX_TIMEOUT_DELAY_MS } from "./constants";
import { appContext } from "./project";
import { getApiAppsRuntimeSession, postApiAppsRuntimeData, postApiAppsRuntimeExecutions } from "./gen";
import { createClient } from "./gen/client";

import type { AppBridgeRequest, AppBridgeResponse, AppContext } from "./types";

export { HOSTED_APP_PROTOCOL } from "./constants";
export { appRoute, connectHostedApp } from "./hosted";
export type {
  AppBridgeRequest,
  AppBridgeResponse,
  AppContext,
  AppExecution,
  AppGrant,
  AppProject,
  HostedApp,
  HostedAppNavigationItem,
  HostedAppState,
} from "./types";

export function request(
  operation: AppBridgeRequest["operation"],
  body?: AppBridgeRequest["body"],
): Promise<AppBridgeResponse["value"]> {
  const apiVersion = getAppSession().protocolVersion ?? UI_EXTENSION_API_VERSION;
  if (parent === window) throw new Error("App actions require an installed extension");
  const requestId = crypto.randomUUID();
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("App action timed out"));
    }, INDEX_TIMEOUT_DELAY_MS);
    const retry = operation === "context" ? setInterval(send, INDEX_RETRY_INTERVAL_MS) : undefined;
    const receive = (event: MessageEvent<Partial<AppBridgeResponse>>) => {
      const message = event.data;
      if (
        !message ||
        typeof message !== "object" ||
        event.source !== parent ||
        message.octonode !== "ui-extension" ||
        message.type !== "app-response" ||
        message.apiVersion !== apiVersion ||
        message.requestId !== requestId
      )
        return;
      cleanup();
      if (message.ok) resolve(message.value);
      else reject(new Error(typeof message.error === "string" && message.error ? message.error : "App action failed"));
    };
    function cleanup() {
      clearTimeout(timeout);
      clearInterval(retry);
      removeEventListener("message", receive);
    }
    addEventListener("message", receive);
    function send() {
      parent.postMessage(
        {
          octonode: "ui-extension",
          apiVersion,
          type: "app-request",
          requestId,
          operation,
          body,
        } satisfies AppBridgeRequest,
        "*",
      );
    }
    send();
  });
}

/** Connects an installed extension to its live workspace and project grants. */
export async function connectApp(): Promise<AppContext> {
  const session = getAppSession();
  const bridgeOptions = (operation: "context" | "data" | "workflow.run") =>
    ({
      client: createClient({
        baseUrl: APP_BRIDGE_ORIGIN,
        fetch: async (input, init) => {
          const call = new Request(input, init);
          const body = call.body ? await call.json() : undefined;
          return Response.json(await request(operation, body), { status: operation === "workflow.run" ? 202 : 200 });
        },
      }),
      throwOnError: true,
    }) satisfies { client: ReturnType<typeof createClient>; throwOnError: true };
  const { data: verified } = await getApiAppsRuntimeSession(bridgeOptions("context"));
  return appContext(session, verified, {
    data: async (body) => (await postApiAppsRuntimeData({ ...bridgeOptions("data"), body })).data,
    run: async (body) => (await postApiAppsRuntimeExecutions({ ...bridgeOptions("workflow.run"), body })).data,
  });
}

export type { AppContextVerified, ConnectAppServerOptions } from "./types";
