import { eventBus } from "rn-common-lib";

export function featureBListen() {
  const off = eventBus.on("USER_LOGIN", (payload) => {
    console.log("[FeatureB] USER_LOGIN received:", payload);
  });

  return off;
}
