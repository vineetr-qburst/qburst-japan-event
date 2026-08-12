/**
 * auth service
 *
 * Handles verifying a LINE Login ID token against LINE's servers and
 * resolving/creating the matching `attendee` record. This is intentionally
 * not a `factories.createCoreService`-based service since `auth` has no
 * content-type of its own.
 */

import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';

import { signAttendeeToken } from '../../../utils/attendee-jwt';

interface LineVerifyResponse {
  iss: string;
  sub: string;
  aud: string;
  exp: number;
  iat: number;
  name?: string;
  picture?: string;
  email?: string;
}

export default ({ strapi }: { strapi: Core.Strapi }) => {
  const service = {
    /**
     * Verifies a LIFF-supplied ID token with LINE's own verification
     * endpoint. This validates the signature, audience (channel id),
     * and expiry server-side - the client-supplied lineUID is never
     * trusted directly.
     */
    async verifyLineIdToken(idToken: string): Promise<LineVerifyResponse> {
      const channelId = process.env.LINE_LOGIN_CHANNEL_ID;

      if (!channelId) {
        throw new Error('LINE_LOGIN_CHANNEL_ID env var is not configured');
      }

      const response = await fetch('https://api.line.me/oauth2/v2.1/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ id_token: idToken, client_id: channelId }).toString(),
      });

      if (!response.ok) {
        throw new errors.UnauthorizedError('Invalid or expired LINE ID token');
      }

      return response.json() as Promise<LineVerifyResponse>;
    },

    async findOrCreateAttendee(linePayload: LineVerifyResponse) {
      const lineUID = linePayload.sub;

      const existing = await strapi.documents('api::attendee.attendee').findFirst({
        filters: { lineUID },
      });

      if (existing) {
        return existing;
      }

      return strapi.documents('api::attendee.attendee').create({
        data: {
          lineUID,
          name: linePayload.name || 'LINE User',
        },
      });
    },

    async loginWithLineIdToken(idToken: string) {
      const linePayload = await service.verifyLineIdToken(idToken);
      const attendee = await service.findOrCreateAttendee(linePayload);

      const token = signAttendeeToken({ attendeeDocumentId: attendee.documentId });

      return {
        token,
        attendee: {
          documentId: attendee.documentId,
          name: attendee.name,
          email: attendee.email,
          phone: attendee.phone,
        },
      };
    },
  };

  return service;
};
