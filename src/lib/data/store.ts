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

/**
 * Module-scoped, so it resets on every hot reload — which is exactly the moment
 * the store's expected shape can have changed, and the only moment the check
 * below is worth paying for. In production this runs once per process.
 */
let healed = false;

export function getStore(): DemoData {
  if (!globalForStore.__sclStore) {
    globalForStore.__sclStore = buildDemoData();
    healed = true;
    return globalForStore.__sclStore;
  }

  if (!healed) {
    healed = true;

    // Heal a store that predates a newly added collection.
    //
    // The store deliberately survives hot reload — nobody wants their demo
    // state wiped on every file save — but that means a dev server running
    // across a change that *adds* a collection holds an object missing it, and
    // the first `for (const x of store.newThing)` throws "not iterable" on a
    // page that is otherwise perfectly correct. That is a confusing hour to
    // lose, and it costs one object comparison per reload to prevent.
    //
    // Backfilling only ever fills gaps: an existing key, including one a demo
    // has already mutated, is never touched.
    //
    // One seed build, once per reload — cheap enough not to be worth optimising
    // further, and the alternative (a hand-maintained key list) is a thing to
    // forget to update, which is the bug this exists to prevent.
    const store = globalForStore.__sclStore as Record<string, unknown>;
    const fresh = buildDemoData() as unknown as Record<string, unknown>;

    for (const key of Object.keys(fresh)) {
      if (!(key in store)) store[key] = fresh[key];
    }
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
