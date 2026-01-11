import { EventBus } from "./eventBus.js";

describe("EventBus", () => {
  test("should deliver payload to listener", () => {
    const bus = new EventBus();
    const received = [];

    bus.on("PING", (p) => received.push(p));
    bus.emit("PING", { ok: true });

    expect(received).toEqual([{ ok: true }]);
  });

  test("unsubscribe should stop receiving events", () => {
    const bus = new EventBus();
    const received = [];

    const off = bus.on("PING", (p) => received.push(p));
    bus.emit("PING", 1);
    off();
    bus.emit("PING", 2);

    expect(received).toEqual([1]);
  });

  test("multiple listeners should all receive events", () => {
    const bus = new EventBus();
    const a = [];
    const b = [];

    bus.on("X", (n) => a.push(n));
    bus.on("X", (n) => b.push(n));

    bus.emit("X", 7);

    expect(a).toEqual([7]);
    expect(b).toEqual([7]);
  });
});
