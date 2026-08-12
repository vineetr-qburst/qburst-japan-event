/**
 * auth controller
 */

import type { Context } from 'koa';

export default {
  async lineLogin(ctx: Context) {
    const { idToken } = (ctx.request.body as { idToken?: unknown }) ?? {};

    if (!idToken || typeof idToken !== 'string') {
      return ctx.badRequest('idToken is required');
    }

    try {
      const { token, attendee } = await strapi.service('api::auth.auth').loginWithLineIdToken(idToken);

      ctx.body = { token, attendee };
    } catch (error) {
      strapi.log.warn(`LINE login failed: ${(error as Error).message}`);
      return ctx.unauthorized('Invalid LINE ID token');
    }
  },
};
