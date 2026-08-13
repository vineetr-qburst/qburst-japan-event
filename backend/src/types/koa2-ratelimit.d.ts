/**
 * `koa2-ratelimit` ships no type declarations and there is no @types
 * package for it, so we declare just the bit of the API we use.
 */
declare module 'koa2-ratelimit' {
  import type { Context, Next } from 'koa';

  interface RateLimitMiddlewareOptions {
    interval?: number | Record<string, number>;
    delayAfter?: number;
    timeWait?: number | Record<string, number>;
    max?: number;
    message?: string;
    messageKey?: string;
    statusCode?: number;
    headers?: boolean;
    skipFailedRequests?: boolean;
    prefixKey?: string;
    prefixKeySeparator?: string;
    whitelist?: string[];
    keyGenerator?: (ctx: Context) => string | Promise<string>;
    getUserId?: (ctx: Context) => unknown;
    skip?: (ctx: Context) => boolean | Promise<boolean>;
    handler?: (ctx: Context) => void;
    onLimitReached?: (ctx: Context) => void;
    weight?: (ctx: Context) => number | Promise<number>;
    store?: unknown;
  }

  export const RateLimit: {
    middleware(options?: RateLimitMiddlewareOptions): (ctx: Context, next: Next) => Promise<unknown>;
  };
}
