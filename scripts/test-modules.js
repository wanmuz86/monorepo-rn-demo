import { featureADemo } from "feature-a";
import { featureBListen } from "feature-b";
import { storage } from "rn-common-lib";

async function main() {
  console.log("== Cross-module test start ==");

  // 1) Feature B subscribes first
  const off = featureBListen();

  // 2) Feature A emits event + writes storage
  const token = await featureADemo();
  console.log("[Runner] token returned from featureADemo():", token);

  // 3) Prove shared storage instance
  const stored = await storage.getItem("token");
  console.log("[Runner] token read from storage:", stored);

  // cleanup
  off();
  console.log("== Cross-module test done ==");
}

main().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
