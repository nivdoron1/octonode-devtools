// Generated from packages/plugin/src/npm/types.ts. Do not edit; run the Octonode SDK sync.
import type {
  NpmClientBinding,
  NpmClientDefinition,
  NpmSdkExport,
  PluginManifest,
  PluginManifestInput,
} from "../../../schema/plugin-sdk";
import type ts from "typescript";

export interface NpmPackageMeta {
  /** Real npm package name (e.g. "@scope/pkg"). */
  name: string;
  /** Package entry point, including an optional exported subpath. */
  moduleSpecifier?: string;
  /** Resolved, pinned version. */
  version: string;
  description?: string;
  author?: string;
  license?: string;
  homepage?: string;
  repository?: string;
  /** Entry declaration or explicitly requested JavaScript source for static SDK inspection. */
  dtsPath: string | null;
  /** Fallback export names discovered at runtime when dtsPath is null. */
  runtimeExports?: string[];
  /** Exact package-manager spec; local fixtures retain their file: source. */
  installSpec?: string;
}

export interface NpmParam {
  name: string;
  required: boolean;
  rest: boolean;
  schema: Record<string, unknown>;
}

export interface NpmNodeDescriptor {
  id: string;
  moduleSpecifier?: string;
  /** Static properties on a constructor/factory result, ending at the method to invoke. */
  methodPath?: string[];
  client?: NpmClientDefinition;
  /** Async iterable output locations collected into bounded JSON arrays. */
  outputStreams?: string[][];
  bindings?: Record<string, NpmClientBinding>;
  /** Export name on the package; "default" for the default export; "" for the generic call node. */
  exportName: string;
  /** Declared parameter order — the emitted node maps named inputs to positional args in this order. */
  params: NpmParam[];
  inputsSchema: Record<string, unknown>;
  outputsSchema: Record<string, unknown>;
  description?: string;
  /** True for the generic `call` escape-hatch node. */
  generic?: boolean;
  /** True when params are unknown (untyped fallback): inputs are `{ args: any[] }`. */
  permissive?: boolean;
}

export interface NpmOutputStreams {
  paths: string[][];
  path: string[];
}

export interface NpmSchemaBudget {
  remaining: number;
}

export interface CompiledNpmPlugin {
  /** A valid octonode.plugin.json object. */
  manifest: PluginManifestInput & Required<Pick<PluginManifestInput, "nodes">>;
  packageName: string;
  moduleSpecifier?: string;
  packageVersion: string;
  nodes: NpmNodeDescriptor[];
  warnings: string[];
  clients?: Record<string, NpmClientDefinition>;
  sdkExports?: NpmSdkExport[];
}

export interface NpmGenerateOptions {
  template?: PluginManifest;
  /** Apply reviewed release metadata to both the authoring definition and default adapter. */
  metadata?: Pick<PluginManifest, "scope" | "author" | "license" | "connections" | "permissions">;
  /** Automatic project imports inspect declarations without evaluating upstream exports. */
  staticOnly?: boolean;
  cacheRoot?: string;
  /** Package spec: `name`, `name@version`, or a local folder path (tests/offline). */
  pkg: string;
  moduleSpecifier?: string;
  id?: string;
  name?: string;
  icon?: string;
  description?: string;
  version?: string;
  include?: string[];
  /** Discover public typed client methods without executing upstream code. */
  discoverClients?: boolean;
  /** Zero-based overload per exported function or client constructor/factory name. */
  overloads?: Record<string, number>;
  exclude?: string[];
  dir?: string;
  force?: boolean;
}

/** An exported symbol paired with the name it should be exposed under. */
export interface ModuleExport {
  symbol: ts.Symbol;
  name: string;
}

export interface NpmGenerateResult {
  dir: string;
  files: string[];
  warnings: string[];
  nodeCount: number;
}

export interface LoadedNpmPackage extends NpmPackageMeta {
  /** Temp dir holding the installed package tree. Caller must rmSync it. */
  tmpDir: string;
}

export type NpmAuthoringFilesNpmRecord = { npm: { spec: string } };

export type GenerateFromNpmManifestNodeRecord = { id: string; command: string };

export type RunStderrRecord = { stderr?: string };

export type LoadNpmPackageNameRecord = { name: string };

export interface NpmMemberTraversal {
  type: ts.Type;
  path: string[];
  seen: Set<ts.Type>;
  static: boolean;
}
