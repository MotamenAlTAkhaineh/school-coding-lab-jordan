import { buildDemoData, type DemoData } from "@/lib/seed/demo-data";

/**
 * Process-wide in-memory store for Demo Mode.
 *
 * Everything a teacher or student does during a demo (creating a class, adding
 * a student, passing an exercise, submitting a quiz) mutates this object, so the
 * dashboards update live — the demo feels like a real product, not a mockup.
 * It resets when the server restarts, which is exactly what you want between
 * one school visit and the next.
 *
 * We hang it off globalThis so Next's dev-mode hot reload doesn't wipe the state
 * on every file save.
 */
const globalForStore = globalThis as unknown as { __sclStore?: DemoData };

export function getStore(): DemoData {
  if (!globalForStore.__sclStore) {
    globalForStore.__sclStore = buildDemoData();
  }
  return globalForStore.__sclStore;
}

/** Test/demo helper: throw away all mutations and re-seed. */
export function resetStore(): void {
  globalForStore.__sclStore = buildDemoData();
}

let counter = 0;
/** Sequential IDs, so we never call Math.random during a server render. */
export function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}
