//src/services/logger.ts
export const logger = {
  info: (...args: any[]) => console.log("[info]", ...args),
  warn: (...args: any[]) => console.warn("[warn]", ...args),
  error: (...args: any[]) => console.error("[error]", ...args),
  captureException: (err: unknown, extra?: Record<string, unknown>) => {
    console.error("[captureException]", err, extra ?? {});
    // Stub para integrar Sentry/Crashlytics en prod.
  },
};
