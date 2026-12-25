// Generated from engine plugin authoring. Do not edit.
import { parseDocument, visit } from "yaml";
import type { PluginReleaseUpdate } from "./types";
import { existsSync, lstatSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  PLUGIN_MANIFEST_FILENAME,
  PLUGIN_CONFIG_MAX_BYTES,
  PluginReleaseConfig,
  bumpPluginVersion,
} from "@octonodes/sdk/plugins";

export function readPluginRelease(root: string) {
  const path = join(root, PLUGIN_MANIFEST_FILENAME);
  if (!existsSync(path)) return undefined;
  const stat = lstatSync(path);
  if (!stat.isFile() || stat.isSymbolicLink() || stat.size > PLUGIN_CONFIG_MAX_BYTES)
    throw new Error("Invalid plugin release file");
  const document = parseDocument(readFileSync(path, "utf8"), { uniqueKeys: true, version: "1.2" });
  visit(document, {
    Alias() {
      throw new Error("Plugin release files cannot contain YAML aliases");
    },
  });
  if (document.errors.length || document.warnings.length) throw new Error("Invalid plugin release JSON/YAML");
  const data = document.toJS({ maxAliasCount: 0 });
  if (data?.schemaVersion === "1") return undefined;
  return { path, config: PluginReleaseConfig.parse(data) };
}

/** Only explicit release edits write the source descriptor. */
export function updatePluginRelease(root: string, release: PluginReleaseUpdate) {
  const current = readPluginRelease(root);
  if (!current) return undefined;
  const version = release.bump
    ? bumpPluginVersion(current.config.version, release.bump)
    : (release.version ?? current.config.version);
  const scope =
    release.scope === "group"
      ? "team"
      : release.scope === "org"
        ? "organization"
        : (release.scope ?? current.config.scope);
  const config = PluginReleaseConfig.parse({
    ...current.config,
    version,
    scope,
    teamId: scope === "team" ? (release.teamId ?? current.config.teamId) : undefined,
    orgId: scope === "organization" ? (release.orgId ?? current.config.orgId) : undefined,
  });
  const source = JSON.stringify(config, null, 2) + "\n";
  writeFileSync(current.path, source);
  return { ...current, config, source };
}
