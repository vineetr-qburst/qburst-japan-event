/**
 * Global rate-limit middleware for the public REST API (`/api/**`).
 *
 * Limits are per caller (authenticated user id if present, otherwise IP)
 * and are fully configurable via env - see RATE_LIMIT_* in .env.example.
 * The admin panel (`/admin`) is untouched, it already has Strapi's own
 * built-in login rate limiting.
 */
import type { Context, Next } from 'koa';
import type { Core } from '@strapi/strapi';
import { RateLimit } from 'koa2-ratelimit';

interface RateLimitMiddlewareConfig {
  enabled?: boolean;
  windowMs?: number;
  max?: number;
  pathPrefix?: string;
}

export default (config: RateLimitMiddlewareConfig, { strapi }: { strapi: Core.Strapi }) => {
  const { enabled = true, windowMs = 60_000, max = 100, pathPrefix = '/api' } = config;

  if (!enabled) {
    strapi.log.info('Rate limiting is disabled (RATE_LIMIT_ENABLED=false)');
    return async (_ctx: Context, next: Next) => next();
  }

  strapi.log.info(`Rate limiting enabled: ${max} requests / ${windowMs}ms per caller on ${pathPrefix}/**`);

  const limiter = RateLimit.middleware({
    interval: windowMs,
    max,
    prefixKey: 'api-rate-limit',
    message: 'Too many requests, please try again later.',
  });

  return async (ctx: Context, next: Next) => {
    if (!ctx.path.startsWith(pathPrefix)) {
      return next();
    }

    return limiter(ctx, next);
  };
};
