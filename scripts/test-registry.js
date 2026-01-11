import { getCombinedRegistry } from "../apps/host-app/src/registry/getCombinedRegistry.js";

function printRegistry(registry) {
  console.log("=== Routes ===");
  registry.routes.forEach((r) => console.log("-", r.name));

  console.log("\n=== Tabs ===");
  registry.tabs.forEach((t) =>
    console.log("-", t.title, "->", t.routeName)
  );
}

try {
  const registry = getCombinedRegistry();

  if (!registry.routes.length) throw new Error("No routes registered");
  if (!registry.tabs.length) throw new Error("No tabs registered");

  printRegistry(registry);

  console.log("\n✅ Registry built successfully");
} catch (err) {
  console.error("\n❌ Registry validation failed:", err.message);
  process.exit(1);
}
