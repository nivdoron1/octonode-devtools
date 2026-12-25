// Generated from engine plugin authoring. Do not edit.
import { z } from "zod";
import { PreparedPluginRuntime } from "@octonodes/sdk/plugins";

export const pluginBuildRecordSchema = z
  .object({
    format: z.literal(1),
    runtime: PreparedPluginRuntime.optional(),
    files: z.record(z.string(), z.string()),
    ui: z
      .array(
        z
          .object({
            nodeId: z.string(),
            apiVersion: z.literal("1"),
            renderer: z.string(),
            target: z.literal("node.inspector.inputs"),
            path: z.string(),
            size: z.number(),
            sha256: z.string(),
          })
          .passthrough(),
      )
      .optional(),
  })
  .passthrough();
