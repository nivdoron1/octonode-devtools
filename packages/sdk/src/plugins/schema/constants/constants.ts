// Generated from packages/schema/src/constants/constants.ts. Do not edit; run the Octonode SDK sync.
export const PLUGIN_SCHEMA_VERSION = "1";
export const PLUGIN_DEFAULT_LICENSE = "MIT";
export const PROJECT_JOB_PROTOCOL = "octonode.project-job.v1";
export const PROJECT_CHECK_CACHE = Object.freeze({
  header: "x-octonode-typecheck-cache",
  encodedBytes: 64 * 1024,
  decodedBytes: 1024 * 1024,
  entries: 8,
});
/** Set to `true` when the local server answers Compile from an unchanged previous result. */
export const PROJECT_COMPILE_REUSED_HEADER = "x-octonode-compile-reused";
export const PROJECT_COMPILE_WARM_HEADER = "x-octonode-compile-warm";
export const PROJECT_COMPILE_IMAGE_HEADER = "x-octonode-compile-image";
export const PROJECT_WORKSPACE_ARCHIVE_EXCLUDES = [".cache", "*.log", "execution-jobs.sqlite*", "execution-snapshots"];
/** Set to `pending` on a Compile answer whose workspace backup still runs as a separate job step. */
export const PROJECT_JOB_PROTECTION_HEADER = "x-octonode-protection";
export const COMMUNITY_MEDIA_IMAGE_BYTES = 8 * 1024 * 1024;
export const COMMUNITY_MEDIA_VIDEO_BYTES = 20 * 1024 * 1024;
export const COMMUNITY_MEDIA_BODY_BYTES = Math.ceil(COMMUNITY_MEDIA_VIDEO_BYTES / 3) * 4 + 4096;
export const COMMUNITY_MEDIA_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
] as const;
export const PLUGIN_MANIFEST_FILENAME = "octonode.plugin.json";
export const PLUGIN_DEFINITION_FILENAMES = [
  "octonode.yml",
  "octonode.yaml",
  "octonode.json",
  PLUGIN_MANIFEST_FILENAME,
] as const;
export const MARKETPLACE_SCOPES = ["user", "group", "org", "public"] as const;

export const SETTINGS_API_VERSION = "octonode.dev/settings/v1";
export const SETTINGS_SECTIONS = ["appearance", "overrides", "layers", "views", "discovery"] as const;

export const WORKSPACE_ACTIONS = [
  "projects:read",
  "projects:write",
  "workflows:run",
  "data:read",
  "data:write",
  "tables:manage",
  "members:invite",
  "members:manage",
  "teams:manage",
  "plugins:publish",
  "plugins:install",
  "plugins:submit",
  "plugins:approve",
  "org:settings",
  "social:read",
  "social:write",
  "social:moderate",
  "tasks:read",
  "tasks:write",
  "tasks:manage",
  "reviews:write",
  "github:connect",
  "github:publish",
  "agents:manage",
  "billing:read",
  "billing:manage",
  "integrations:read",
  "integrations:manage",
  "design:read",
  "design:review",
  "previews:read",
  "previews:manage",
  "terminal:use",
  "workflow-agents:run",
  "workflow-agents:manage",
  "agent-operations:read",
  "agent-operations:manage",
  "data:export",
  "data:restore",
  "variables:read",
  "variables:manage",
  "variables:reveal",
  "variables:use",
  "workspace:delete",
  "knowledge:read",
  "content:read",
  "content:write",
  "content:publish",
  "content:moderate",
  "apps:read",
  "apps:use",
  "apps:manage",
  "tokens:create",
  "tokens:use",
  "tokens:delegate",
  "tokens:manage",
  "policy:read",
  "policy:manage",
  "usage:read",
  "usage:manage",
  "remote:enroll",
  "remote:connect",
  "remote:execute",
  "remote:manage",
] as const;

export type WorkspaceAction = (typeof WORKSPACE_ACTIONS)[number];

export const APP_RELEASE_NOTES_MAX_LENGTH = 4000;
export const APP_ACTIONS = [
  "projects:read",
  "data:read",
  "data:write",
  "workflows:run",
  "read:project",
  "write:project",
] as const;

/** User authority ceilings are distinct from exact installation grants. */
export const APP_ACTION_PERMISSIONS = {
  "projects:read": "projects:read",
  "data:read": "data:read",
  "data:write": "data:write",
  "workflows:run": "workflows:run",
  "read:project": "projects:read",
  "write:project": "projects:write",
} as const satisfies Record<(typeof APP_ACTIONS)[number], WorkspaceAction>;

export const AGENT_RUN_STATUSES = [
  "queued",
  "running",
  "approval_required",
  "completed",
  "cancelled",
  "failed",
] as const;

export const AGENT_ERROR_CODES = [
  "engine_incompatible",
  "provider_not_configured",
  "service_unavailable",
  "provider_rate_limited",
  "provider_unavailable",
  "timeout",
  "cancelled",
  "invalid_model_response",
  "invalid_tool_call",
  "tool_failed",
  "step_limit",
  "token_limit",
  "usage_limit",
  "permission_denied",
  "approval_denied",
  "conflict",
  "internal_error",
] as const;

export const AGENT_TOOL_RISKS = ["read", "write", "high"] as const;

export const COLLABORATION_ACTIONS = [
  "social:read",
  "social:write",
  "social:moderate",
  "tasks:read",
  "tasks:write",
  "tasks:manage",
  "reviews:write",
  "design:read",
  "design:review",
  "github:connect",
  "github:publish",
  "agents:manage",
  "data:export",
  "data:restore",
  "variables:read",
  "variables:manage",
  "variables:reveal",
  "variables:use",
  "workspace:delete",
  "content:read",
  "content:write",
  "content:publish",
  "content:moderate",
] as const satisfies readonly WorkspaceAction[];

export const TASK_SPACE_TEMPLATES = ["simple", "kanban", "scrum"] as const;
export const TASK_STATUS_CATEGORIES = ["todo", "in_progress", "done"] as const;
export const WORK_ITEM_LEVELS = ["initiative", "epic", "standard", "subtask"] as const;
export const BUILTIN_WORK_ITEM_TYPES = ["initiative", "epic", "story", "task", "bug", "subtask"] as const;
export const WORK_ITEM_PRIORITIES = ["highest", "high", "medium", "low", "lowest"] as const;
export const TASK_FIELD_TYPES = [
  "text",
  "number",
  "single_select",
  "multi_select",
  "date",
  "checkbox",
  "user",
  "url",
] as const;
export const TASK_VIEW_LAYOUTS = ["board", "list", "calendar", "timeline"] as const;
export const TASK_VIEW_GROUPS = [
  "status",
  "assignee",
  "priority",
  "type",
  "tag",
  "sprint",
  "release",
  "custom_single_select",
  "none",
] as const;
export const TASK_VIEW_SORTS = ["rank", "updated", "due", "priority"] as const;
export const TASK_LINK_TYPES = ["blocks", "duplicates", "relates"] as const;
export const TASK_SPRINT_STATES = ["future", "active", "completed"] as const;
export const TASK_RELEASE_STATES = ["unreleased", "released", "archived"] as const;
/** One bulk request may touch at most this many work items, in a single all-or-nothing transaction. */
export const TASK_MENTION_LIMIT = 10;
export const WORK_ITEM_BULK_LIMIT = 100;
/** A subtree read returns at most this many items; deeper or wider trees report `truncated`. */
export const WORK_ITEM_TREE_LIMIT = 1000;
/** Space configuration bounds; statuses also bound the status filter. */
export const TASK_STATUS_LIMIT = 20;
export const WORK_ITEM_TYPE_LIMIT = 50;
export const TASK_FIELD_LIMIT = 50;
export const TASK_FIELD_OPTION_LIMIT = 100;
/**
 * Task attachments live in a private R2 bucket. Types are an allowlist (no HTML or SVG, which can run script);
 * the size cap is bounded by the Worker request body limit.
 */
export const TASK_ATTACHMENT_MAX_BYTES = 50 * 1024 * 1024;
export const TASK_ATTACHMENT_ITEM_LIMIT = 50;
export const TASK_ATTACHMENT_WORKSPACE_QUOTA_BYTES = 5 * 1024 * 1024 * 1024;
export const TASK_ATTACHMENT_INLINE_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/avif",
  "video/mp4",
  "video/webm",
  "application/pdf",
] as const;
export const TASK_ATTACHMENT_MIME_TYPES = [
  ...TASK_ATTACHMENT_INLINE_MIME_TYPES,
  "text/plain",
  "text/markdown",
  "text/csv",
  "application/json",
  "application/zip",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
] as const;

export const SOURCE_CONTROL_REGION_KINDS = [
  "if",
  "switch",
  "for",
  "while",
  "do-while",
  "for-in",
  "for-of",
  "break",
  "continue",
  "label",
  "try",
  "catch",
  "finally",
  "return",
  "initializer",
  "assignment",
  "expression",
] as const;

export const PLATFORM_CAPABILITIES = [
  "workspace_identity",
  "workspace_social",
  "task_management",
  "workspace_admin",
  "workflow_execution",
  "billing",
  "design_review",
  "design_preview",
  "architecture",
  "repository_registry",
  "repository_discovery",
  "repository_git_read",
  "repository_git_write",
  "design_architecture_embed",
  "workspace_registry_backup_restore",
  "github",
  "slack",
  "google",
  "meta",
  "qwen",
  "workflow_agents",
  "cloud_terminal",
  "mcp_catalog",
  "monitoring",
  "agent_monitoring",
  "backup_restore",
  "write_authority",
  "community_read",
  "community_authoring",
  "community_publishing",
  "workflow_templates",
] as const;

export const CAPABILITY_MODES = ["trusted-local", "configured-local-cloud", "hosted"] as const;

export const CAPABILITY_UNAVAILABLE_REASONS = [
  "not_implemented",
  "requires_cloud_configuration",
  "requires_hosted_runtime",
  "provider_not_configured",
  "disabled_by_policy",
  "missing_entitlement",
  "missing_permission",
] as const;

export const PLUGIN_RELEASE_FILES = [PLUGIN_MANIFEST_FILENAME] as const;
export const PLUGIN_PUBLISH_AUDIENCE = "https://plugins.octonodes.com";
export const PLUGIN_CONFIG_MAX_BYTES = 65_536;
export const PLUGIN_PUBLISH_MAX_BYTES = 32 * 1024 * 1024;

export const ICON_NAMES = [
  "arrow-up-down",
  "asterisk",
  "binary",
  "bomb",
  "box",
  "boxes",
  "braces",
  "calculator",
  "calendar",
  "calendar-clock",
  "calendar-minus",
  "calendar-plus",
  "calendar-search",
  "camera",
  "case-lower",
  "case-upper",
  "chart-no-axes-column",
  "chart-no-axes-combined",
  "check-check",
  "chevron-left",
  "chevron-right",
  "chevrons-left",
  "chevrons-right",
  "circle-check",
  "circle-dashed",
  "circle-slash",
  "circle-x",
  "clock",
  "code",
  "copy-x",
  "corner-down-left",
  "database",
  "dices",
  "equal",
  "equal-not",
  "file-input",
  "file-output",
  "file-terminal",
  "file-text",
  "files",
  "filter",
  "fingerprint",
  "flag",
  "flask",
  "folder-plus",
  "folder-search",
  "function",
  "git-branch",
  "git-merge",
  "group",
  "hash",
  "hook",
  "house",
  "info",
  "key-round",
  "list",
  "list-check",
  "list-checks",
  "list-collapse",
  "list-end",
  "list-filter",
  "list-minus",
  "list-ordered",
  "list-plus",
  "list-restart",
  "list-start",
  "list-tree",
  "merge",
  "monitor",
  "octagon-x",
  "package",
  "package-x",
  "pencil",
  "play",
  "regex",
  "remove-formatting",
  "repeat",
  "repeat-2",
  "replace",
  "ruler",
  "scan-eye",
  "scissors",
  "search",
  "search-check",
  "server-cog",
  "settings",
  "shapes",
  "shield-alert",
  "shield-check",
  "shuffle",
  "sigma",
  "space",
  "split",
  "terminal",
  "test-tube",
  "text-cursor",
  "text-cursor-input",
  "ticket",
  "trash-2",
  "truck",
  "type",
  "typescript",
  "ungroup",
  "variable",
  "wand",
  "wave",
  "webhook",
  "workflow",
  "x",
] as const;

export const GITLAB_PATH_URL = "https://gitlab.com/";

/** The largest native catalog page; generated platform operations are never sent all at once. */
export const NATIVE_CATALOG_QUERY_LIMIT = 1000;
export const NATIVE_CATALOG_DEFAULT_LIMIT = 100;

/** The small workspace state files that exist only on the project container's disk (registry, lifecycle, ...). */
export const WORKSPACE_STATE_MAX_FILES = 20_000;
