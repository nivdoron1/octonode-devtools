// Generated from packages/common/src/json/safety.ts. Do not edit; run the Octonode SDK sync.
export const jsonSafetyError = checker(false);
/** octonode.json.v1 payloads have tighter limits than schema documents. */
export const runtimeJsonError = checker(true);

function checker(runtime: boolean) {
  return function inspect(value: unknown, path = "$", ancestors = new Set<object>()): string | undefined {
    if (value === null || typeof value === "string" || typeof value === "boolean") return undefined;
    if (typeof value === "number") {
      if (!Number.isFinite(value)) return `${path} is not a finite number`;
      if (runtime && Number.isInteger(value) && !Number.isSafeInteger(value)) return `${path} is not a safe integer`;
      return undefined;
    }
    if (typeof value !== "object") return `${path} has type ${typeof value}`;
    if (ancestors.has(value)) return `${path} is cyclic`;
    if (runtime && ancestors.size >= 64) return `${path} exceeds the JSON depth limit`;
    ancestors.add(value);
    try {
      if (Object.getOwnPropertySymbols(value).length) return `${path} has symbol keys`;
      if (Array.isArray(value)) {
        if (runtime && Object.getOwnPropertyNames(value).length !== value.length + 1)
          return `${path} is not a dense JSON array`;
        for (let index = 0; index < value.length; index++) {
          const descriptor = Object.getOwnPropertyDescriptor(value, index);
          if (!descriptor || !("value" in descriptor)) return `${path}[${index}] is not an array element`;
          const error = inspect(descriptor.value, `${path}[${index}]`, ancestors);
          if (error) return error;
        }
        return undefined;
      }
      const prototype = Object.getPrototypeOf(value);
      if (prototype !== Object.prototype && prototype !== null) return `${path} is not a plain object`;
      for (const key of Object.getOwnPropertyNames(value)) {
        const descriptor = Object.getOwnPropertyDescriptor(value, key);
        if (!descriptor?.enumerable || !("value" in descriptor)) return `${path}.${key} is not a JSON field`;
        const error = inspect(descriptor.value, `${path}.${key}`, ancestors);
        if (error) return error;
      }
      return undefined;
    } catch {
      return "could not inspect JSON payload";
    } finally {
      ancestors.delete(value);
    }
  };
}
