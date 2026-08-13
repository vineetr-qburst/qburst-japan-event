/**
 * event controller
 */

import type { Context } from 'koa';

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::event.event', ({ strapi }) => ({
  /**
   * `GET /api/events/:eventDocumentId/seats` - public seat-availability
   * snapshot for an event ("X of Y seats left"), so the frontend can show
   * capacity without needing to be logged in.
   *
   * `seats_total` on the event itself is a fixed number set by the admin
   * and is never decremented - this endpoint computes `seats_confirmed`
   * live (a count of `user-event` rows with `user_response: 'yes'`), the
   * same way `user-event.submitRsvp` enforces the cap. It doesn't add a
   * stored counter, just exposes that same live count for read purposes.
   */
  async seats(ctx: Context) {
    const { eventDocumentId } = ctx.params;

    const event = await strapi.documents('api::event.event').findOne({
      documentId: eventDocumentId,
    });

    if (!event) {
      return ctx.notFound('Event not found');
    }

    const seatsConfirmed = await strapi.documents('api::user-event.user-event').count({
      filters: { event: { id: event.id }, user_response: 'yes' },
    });

    const seatsTotal = event.seats_total ?? null;
    const seatsRemaining = seatsTotal != null ? Math.max(seatsTotal - seatsConfirmed, 0) : null;

    ctx.body = {
      data: {
        seats_total: seatsTotal,
        seats_confirmed: seatsConfirmed,
        seats_remaining: seatsRemaining,
      },
    };
  },
}));
