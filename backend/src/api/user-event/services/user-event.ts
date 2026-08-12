/**
 * user-event service
 */

import { randomUUID } from 'crypto';

import { factories } from '@strapi/strapi';
import { errors } from '@strapi/utils';

type RsvpResponse = 'yes' | 'no';

export default factories.createCoreService('api::user-event.user-event', ({ strapi }) => ({
  /**
   * Looks up the attendee's existing RSVP for an event, if any. Returns
   * `null` when they haven't responded yet - the caller distinguishes this
   * from "event not found", which still throws.
   */
  async getRsvp({
    attendee,
    eventDocumentId,
  }: {
    attendee: { id: number };
    eventDocumentId: string;
  }) {
    const event = await strapi.documents('api::event.event').findOne({
      documentId: eventDocumentId,
    });

    if (!event) {
      throw new errors.NotFoundError('Event not found');
    }

    return strapi.documents('api::user-event.user-event').findFirst({
      filters: { event: { id: event.id }, attendee: { id: attendee.id } },
    });
  },

  /**
   * Creates or updates the attendee's RSVP for an event, enforcing the
   * event's seat capacity when confirming "yes".
   *
   * Wrapped in a DB transaction so the seat-count check and the
   * create/update happen atomically from this request's point of view.
   * Note: without an explicit row lock this still leaves a narrow race
   * window under heavy concurrent load right at the capacity boundary -
   * acceptable for an event RSVP flow, but worth revisiting (e.g. a
   * `SELECT ... FOR UPDATE` on the event row) if seats become highly
   * contested.
   */
  async submitRsvp({
    attendee,
    eventDocumentId,
    response,
  }: {
    attendee: { id: number; documentId: string };
    eventDocumentId: string;
    response: RsvpResponse;
  }) {
    return strapi.db.transaction(async () => {
      const event = await strapi.documents('api::event.event').findOne({
        documentId: eventDocumentId,
      });

      if (!event) {
        throw new errors.NotFoundError('Event not found');
      }

      const existing = await strapi.documents('api::user-event.user-event').findFirst({
        filters: { event: { id: event.id }, attendee: { id: attendee.id } },
      });

      if (response === 'yes' && event.seats_total != null) {
        const alreadyConfirmed = existing?.user_response === 'yes';

        if (!alreadyConfirmed) {
          const confirmedCount = await strapi.documents('api::user-event.user-event').count({
            filters: { event: { id: event.id }, user_response: 'yes' },
          });

          if (confirmedCount >= event.seats_total) {
            throw new errors.ApplicationError('This event is fully booked');
          }
        }
      }

      // pass_token is only ever assigned/reused on a "yes" - a "no" leaves
      // it untouched so flipping back to "yes" later reuses the same pass.
      const passToken = response === 'yes' ? existing?.pass_token ?? randomUUID() : undefined;

      if (existing) {
        return strapi.documents('api::user-event.user-event').update({
          documentId: existing.documentId,
          data: {
            user_response: response,
            attendance_status: existing.attendance_status ?? 'registered',
            ...(passToken !== undefined ? { pass_token: passToken } : {}),
          },
        });
      }

      return strapi.documents('api::user-event.user-event').create({
        data: {
          event: event.documentId,
          attendee: attendee.documentId,
          user_response: response,
          attendance_status: 'registered',
          ...(passToken !== undefined ? { pass_token: passToken } : {}),
        },
      });
    });
  },

  /**
   * Flips a registration to "checked_in" when its `pass_token` (the
   * attendee's QR pass) is scanned at the venue. Idempotent - scanning an
   * already checked-in pass just returns the existing record.
   */
  async checkinByPassToken(passToken: string) {
    const userEvent = await strapi.documents('api::user-event.user-event').findFirst({
      filters: { pass_token: passToken },
      populate: ['attendee', 'event'],
    });

    if (!userEvent) {
      throw new errors.NotFoundError('No RSVP found for this pass token');
    }

    if (userEvent.attendance_status === 'checked_in') {
      return userEvent;
    }

    return strapi.documents('api::user-event.user-event').update({
      documentId: userEvent.documentId,
      data: {
        attendance_status: 'checked_in',
        user_in: new Date().toISOString(),
      },
      populate: ['attendee', 'event'],
    });
  },
}));
