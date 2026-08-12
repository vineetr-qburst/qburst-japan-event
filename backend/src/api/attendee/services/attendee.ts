/**
 * attendee service
 */

import { factories } from '@strapi/strapi';

const UPDATABLE_FIELDS = ['name', 'email', 'phone', 'address', 'profession', 'company'] as const;

type UpdatableAttendeeData = Partial<Record<(typeof UPDATABLE_FIELDS)[number], string>>;

export default factories.createCoreService('api::attendee.attendee', ({ strapi }) => ({
  /**
   * Updates the profile fields collected in the "Confirm your seat" form
   * (name, company, job title, phone, email). Never touches `lineUID` or
   * relations - callers must go through this whitelist rather than
   * passing the request body straight through.
   */
  async updateProfile({
    attendeeDocumentId,
    data,
  }: {
    attendeeDocumentId: string;
    data: Record<string, unknown>;
  }) {
    const sanitizedData: UpdatableAttendeeData = {};

    for (const field of UPDATABLE_FIELDS) {
      if (typeof data[field] === 'string') {
        sanitizedData[field] = data[field] as string;
      }
    }

    return strapi.documents('api::attendee.attendee').update({
      documentId: attendeeDocumentId,
      data: sanitizedData,
    });
  },
}));
