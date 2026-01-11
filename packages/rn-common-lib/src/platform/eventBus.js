export class EventBus {
  constructor() {
    this.listeners = new Map(); // eventName -> Set(handlers)
  }

  on(eventName, handler) {
    const set = this.listeners.get(eventName) || new Set();
    set.add(handler);
    this.listeners.set(eventName, set);

    // return unsubscribe function
    return () => {
      const current = this.listeners.get(eventName);
      if (!current) return;
      current.delete(handler);
      if (current.size === 0) this.listeners.delete(eventName);
    };
  }

  emit(eventName, payload) {
    const set = this.listeners.get(eventName);
    if (!set) return;
    for (const handler of set) handler(payload);
  }

  clear() {
    this.listeners.clear();
  }
}

// shared singleton bus
export const eventBus = new EventBus();
