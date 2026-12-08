/// <reference types="astro/client" />

interface Window {
  trackGAEvent?: (eventName: string, params?: Record<string, unknown>) => void;
}
