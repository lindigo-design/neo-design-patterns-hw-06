import { IMessageService } from "./IMessageService";

export function createRateLimitProxy(
  service: IMessageService,
  intervalMs: number
): IMessageService {
  let lastCallTime = 0;

  return new Proxy(service, {
    get(target, prop, receiver) {
      const originalValue = Reflect.get(target, prop, receiver);

      if (prop !== "send" || typeof originalValue !== "function") {
        return originalValue;
      }

      return function (message: string): void {
        const now = Date.now();
        const timePassed = now - lastCallTime;

        if (timePassed < intervalMs) {
          console.log("[RateLimit] skipped");
          return;
        }

        lastCallTime = now;
        originalValue.call(target, message);
      };
    },
  });
}