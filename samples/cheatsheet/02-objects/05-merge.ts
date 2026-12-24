// @title Extending what's there
// @note Interfaces with the same name merge. That's how you add to global or library types.
declare global {
  interface Window {
    analytics?: { track(event: string): void };
  }
}

window.analytics?.track('page-view');
