// Generated from packages/plugin-runtime/src/definitions/compiler/schema.ts. Do not edit; run the Octonode SDK sync.
import { PluginManifest, PluginNode } from "../../../schema/plugin-sdk";

export const customizationSchema = PluginNode.omit({
  command: true,
  language: true,
  inputs: true,
  outputs: true,
  implementation: true,
})
  .partial()
  .strict();
export const customizationSchema2 = PluginNode.omit({
  command: true,
  language: true,
  inputs: true,
  outputs: true,
  implementation: true,
})
  .partial()
  .strict();
export const customizationSchema3 = PluginNode.omit({
  command: true,
  language: true,
  inputs: true,
  outputs: true,
  implementation: true,
})
  .partial()
  .strict();

export const manifestSchema = PluginManifest.innerType().strict();
