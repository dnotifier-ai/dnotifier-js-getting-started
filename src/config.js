import { DNotifier } from "@dnotifier-realtime/dnotifier";

// Reads your project keys from .env (see .env.example).
// This code runs on your machine or server. Never put the secret in browser or mobile code.
try {
  process.loadEnvFile(".env");
} catch {
  // No .env file: fall back to variables already set in your shell.
}

export function createClient() {
  const appId = process.env.DNOTIFIER_APP_ID;
  const secret = process.env.DNOTIFIER_SECRET;

  if (!appId || !secret || appId === "your-app-id" || secret === "your-secret") {
    console.error(
      "Missing keys. Copy .env.example to .env and add the App ID and Secret of your project from https://app.dnotifier.com"
    );
    process.exit(1);
  }

  return new DNotifier({
    appId,
    secret,
    userId: process.env.DNOTIFIER_USER_ID || "getting-started",
    // Use "http" for agents and workflows. "ws" is for realtime messaging.
    transport: "http",
  });
}
