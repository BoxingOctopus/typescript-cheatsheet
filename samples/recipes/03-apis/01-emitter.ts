// @title Typed events
// @note One map from event name to payload types both `on` and `emit`.
class Emitter<Events extends Record<string, unknown>> {
  #handlers: { [K in keyof Events]?: ((e: Events[K]) => void)[] } = {};

  on<K extends keyof Events>(name: K, run: (e: Events[K]) => void) {
    (this.#handlers[name] ??= []).push(run);
  }
  emit<K extends keyof Events>(name: K, event: Events[K]) {
    this.#handlers[name]?.forEach((run) => run(event));
  }
}

const bus = new Emitter<{ login: { id: number }; logout: null }>();

bus.on('login', (e) => e.id);
//               ^?
bus.emit('login', { id: '7' });
//! 2322
