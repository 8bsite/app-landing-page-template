export {};

declare global {
  interface Window {
    motionKit?: {
      live: boolean;
      wheel?: { stop(): void; start(): void };
      [key: string]: unknown;
    };
    motionReady?: Promise<void>;
  }
}
