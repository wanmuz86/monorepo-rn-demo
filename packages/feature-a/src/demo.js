import { eventBus, analytics, storage } from "rn-common-lib";

export async function featureADemo() {
  analytics.track({ name: "SCREEN_VIEW", props: { screen: "FeatureAHome" } });

  eventBus.emit("USER_LOGIN", { userId: "u-123" });

  await storage.setItem("token", "abc123");
  const token = await storage.getItem("token");

  return token;
}
