declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, unknown>; u?: string },
    ) => void;
  }
}

export function trackPageview(path?: string): void {
  if (typeof window.plausible !== "function") return;
  const url = path ?? `${window.location.pathname}${window.location.search}`;
  window.plausible("pageview", { u: url });
}