/**
 * user-event controller
 */

import type { Context } from 'koa';

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::user-event.user-event', ({ strapi }) => ({
  /**
   * Attendee-facing "what did I answer" action, so the frontend can
   * render the RSVP button's initial state without blindly re-submitting.
   * Returns `{ data: null }` (not a 404) when the attendee hasn't RSVP'd
   * to this event yet - that's a normal state, not an error.
   */
  async getRsvp(ctx: Context) {
    const attendee = ctx.state.user as { id: number; documentId: string } | undefined;

    if (!attendee) {
      return ctx.unauthorized('You must be logged in to view your RSVP');
    }

    const { eventDocumentId } = ctx.params;

    const userEvent = await strapi.service('api::user-event.user-event').getRsvp({
      attendee,
      eventDocumentId,
    });

    ctx.body = { data: userEvent ?? null };
  },

  /**
   * Attendee-facing RSVP action. Requires the `line-jwt` auth strategy
   * (see routes/custom-user-event.ts), which populates `ctx.state.user`
   * with the authenticated attendee.
   */
  async rsvp(ctx: Context) {
    const attendee = ctx.state.user as { id: number; documentId: string } | undefined;

    if (!attendee) {
      return ctx.unauthorized('You must be logged in to RSVP');
    }

    const { eventDocumentId } = ctx.params;
    const { response } = (ctx.request.body as { response?: unknown }) ?? {};

    if (response !== 'yes' && response !== 'no') {
      return ctx.badRequest("response must be 'yes' or 'no'");
    }

    const userEvent = await strapi.service('api::user-event.user-event').submitRsvp({
      attendee,
      eventDocumentId,
      response,
    });

    ctx.body = { data: userEvent };
  },

  /**
   * Staff-facing check-in action. Restricted to Strapi API tokens (see
   * routes/custom-user-event.ts) - never to attendee `line-jwt` tokens.
   */
  async checkin(ctx: Context) {
    const { passToken } = ctx.params;

    if (!passToken) {
      return ctx.badRequest('passToken is required');
    }

    const userEvent = await strapi.service('api::user-event.user-event').checkinByPassToken(passToken);

    ctx.body = { data: userEvent };
  },
}));
