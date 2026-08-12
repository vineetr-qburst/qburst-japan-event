/**
 * line controller
 */

import crypto from 'crypto';

import type { Context } from 'koa';

const UNPARSED_BODY = Symbol.for('unparsedBody');

export default {
  /**
   * LINE Messaging API webhook for the Official Account. Verifies the
   * `X-Line-Signature` header (HMAC-SHA256 of the raw body, keyed with the
   * OA's Messaging API channel secret) before trusting the payload - this
   * endpoint is otherwise unauthenticated (`config.auth: false`), so
   * signature verification is the only thing standing between it and the
   * public internet.
   */
  async webhook(ctx: Context) {
    const channelSecret = process.env.LINE_OA_CHANNEL_SECRET;

    if (!channelSecret) {
      strapi.log.error('LINE_OA_CHANNEL_SECRET is not configured; rejecting webhook call');
      return ctx.internalServerError();
    }

    const signatureHeader = ctx.request.header['x-line-signature'];
    const signature = Array.isArray(signatureHeader) ? signatureHeader[0] : signatureHeader;
    const rawBody = (ctx.request.body as Record<symbol, unknown> | undefined)?.[UNPARSED_BODY] as
      | Buffer
      | undefined;

    if (!signature || !rawBody) {
      return ctx.unauthorized('Missing signature or body');
    }

    const expectedSignature = crypto.createHmac('sha256', channelSecret).update(rawBody).digest('base64');

    const signatureBuffer = Buffer.from(signature, 'utf8');
    const expectedBuffer = Buffer.from(expectedSignature, 'utf8');

    const isValid =
      signatureBuffer.length === expectedBuffer.length && crypto.timingSafeEqual(signatureBuffer, expectedBuffer);

    if (!isValid) {
      return ctx.unauthorized('Invalid signature');
    }

    const events = ((ctx.request.body as { events?: unknown[] }) ?? {}).events ?? [];

    await Promise.all(events.map((event) => strapi.service('api::line.line').handleWebhookEvent(event)));

    ctx.body = { status: 'ok' };
  },
};
