// Generated from packages/schema/src/plugin/authoring/inventory.schema.ts. Do not edit; run the Octonode SDK sync.
import { z } from "zod";
import { JsonSchema } from "../../ipc";
import { NpmClientDefinition, PluginNode } from "../plugin.schema";

export const workflowInventorySchema = z.object({
  key: z.string().regex(/^[a-f0-9]{24}$/),
  definition: PluginNode,
  files: z.record(z.string()),
  dependencies: z.record(z.string()),
});

export const npmInventorySchema = z.object({
  packageName: z.string().min(1),
  packageVersion: z.string().min(1),
  installSpec: z.string().optional(),
  descriptor: z.object({
    id: z.string(),
    exportName: z.string(),
    moduleSpecifier: z.string().optional(),
    methodPath: z.array(z.string()).optional(),
    client: NpmClientDefinition.optional(),
    outputStreams: z.array(z.array(z.string())).optional(),
    params: z.array(z.object({ name: z.string(), required: z.boolean(), rest: z.boolean(), schema: JsonSchema })),
    inputsSchema: JsonSchema,
    outputsSchema: JsonSchema,
    description: z.string().optional(),
    generic: z.boolean().optional(),
    permissive: z.boolean().optional(),
  }),
});
