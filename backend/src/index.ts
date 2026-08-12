import type { Core } from '@strapi/strapi';

import { verifyAttendeeToken } from './utils/attendee-jwt';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }: { strapi: Core.Strapi }) {
    // Custom Content API auth strategy for attendees logged in via LINE Login.
    // Separate from the built-in `users-permissions` and `content-api-token`
    // strategies - attendees are not users-permissions users, so routes opt
    // into this strategy explicitly via `config.auth.strategies: ['line-jwt']`.
    strapi.auth.register('content-api', {
      name: 'line-jwt',
      async authenticate(ctx) {
        const { authorization } = ctx.request.header;

        if (!authorization) {
          return { authenticated: false };
        }

        const [scheme, token] = authorization.split(' ');

        if (scheme?.toLowerCase() !== 'bearer' || !token) {
          return { authenticated: false };
        }

        let payload;
        try {
          payload = verifyAttendeeToken(token);
        } catch {
          return { authenticated: false, error: new Error('Invalid or expired session token') };
        }

        const attendee = await strapi.documents('api::attendee.attendee').findOne({
          documentId: payload.attendeeDocumentId,
        });

        if (!attendee) {
          return { authenticated: false, error: new Error('Attendee not found') };
        }

        ctx.state.user = attendee;

        return { authenticated: true, credentials: attendee };
      },
    });
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap(/* { strapi }: { strapi: Core.Strapi } */) {},
};
