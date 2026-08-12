/**
 * line service
 *
 * Handles LINE Messaging API webhook events for the Official Account
 * (currently just follow/unfollow, to keep `user-event.line_oa_followed`
 * in sync). Not a `factories.createCoreService`-based service since
 * `line` has no content-type of its own.
 */

import type { Core } from '@strapi/strapi';

interface LineWebhookEvent {
  type: string;
  source?: { userId?: string };
}

export default ({ strapi }: { strapi: Core.Strapi }) => {
  const service = {
    async handleWebhookEvent(event: LineWebhookEvent) {
      const lineUID = event.source?.userId;

      if (!lineUID) {
        return;
      }

      if (event.type === 'follow') {
        await service.setFollowStatus(lineUID, true);
      } else if (event.type === 'unfollow') {
        await service.setFollowStatus(lineUID, false);
      }
    },

    /**
     * `line_oa_followed` lives on `user-event` (per-registration), not on
     * `attendee`, so a follow/unfollow updates every registration this
     * attendee currently has.
     */
    async setFollowStatus(lineUID: string, followed: boolean) {
      const attendee = await strapi.documents('api::attendee.attendee').findFirst({
        filters: { lineUID },
      });

      if (!attendee) {
        return;
      }

      const userEvents = await strapi.documents('api::user-event.user-event').findMany({
        filters: { attendee: { id: attendee.id } },
      });

      await Promise.all(
        userEvents.map((userEvent) =>
          strapi.documents('api::user-event.user-event').update({
            documentId: userEvent.documentId,
            data: { line_oa_followed: followed },
          })
        )
      );
    },
  };

  return service;
};
