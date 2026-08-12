/**
 * attendee controller
 */

import type { Context } from 'koa';

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::attendee.attendee', ({ strapi }) => ({
  /**
   * `GET /api/me` - the logged-in attendee's own profile, for hydrating
   * the Profile screen or pre-filling the registration form on a repeat
   * visit.
   */
  async me(ctx: Context) {
    const attendee = ctx.state.user as Record<string, unknown> | undefined;

    if (!attendee) {
      return ctx.unauthorized('You must be logged in');
    }

    const { lineUID, ...profile } = attendee;

    ctx.body = { data: profile };
  },

  /**
   * `PUT /api/me` - saves the "Confirm your seat" form fields (name,
   * company, job title, phone, email) against the logged-in attendee.
   */
  async updateMe(ctx: Context) {
    const attendee = ctx.state.user as { documentId: string } | undefined;

    if (!attendee) {
      return ctx.unauthorized('You must be logged in');
    }

    const updated = await strapi.service('api::attendee.attendee').updateProfile({
      attendeeDocumentId: attendee.documentId,
      data: (ctx.request.body as Record<string, unknown>) ?? {},
    });

    const { lineUID, ...profile } = updated;

    ctx.body = { data: profile };
  },
}));
