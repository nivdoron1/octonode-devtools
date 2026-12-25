// Generated from packages/schema/src/plugin/version.schema.ts. Do not edit; run the Octonode SDK sync.
import { z } from "zod";

/** SemVer 2.0.0: no leading zeroes in numeric identifiers. */
export const PluginVersion = z
  .string()
  .max(200)
  .regex(
    /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+[0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*)?$/,
    "Use a semantic version such as 1.2.3 or 2.0.0-beta.1",
  );
