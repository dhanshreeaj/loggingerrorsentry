import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://27dcb6e4956565b5a6c6e9fd7410ebe4@o4510034213273600.ingest.de.sentry.io/4510039904026704",

  integrations: [
    Sentry.browserTracingIntegration(), // replaces BrowserTracing
    Sentry.replayIntegration(), // optional, for session replay
  ],
  tracesSampleRate: 1.0,
  enableLogs: false,
  debug: false,
  replaysSessionSampleRate: 0.1, // sample 10% of sessions
  replaysOnErrorSampleRate: 1.0, // 100
});
