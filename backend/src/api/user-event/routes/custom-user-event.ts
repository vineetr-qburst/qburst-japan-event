/**
 * Custom user-event routes, kept separate from the default
 * `factories.createCoreRouter` routes in routes/user-event.ts.
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/events/:eventDocumentId/booking',
      handler: 'user-event.getRsvp',
      config: {
        // Only the attendee themselves may read their own RSVP status.
        auth: { strategies: ['line-jwt'] },
      },
    },
    {
      method: 'POST',
      path: '/events/:eventDocumentId/booking',
      handler: 'user-event.rsvp',
      config: {
        // Only attendees authenticated via LINE Login may RSVP.
        auth: { strategies: ['line-jwt'] },
      },
    },
    {
      method: 'POST',
      path: '/checkin/:passToken',
      handler: 'user-event.checkin',
      config: {
        // Staff-only: requires a Strapi API token (Full access, or a
        // "Custom" token scoped to api::user-event.user-event.checkin).
        auth: {
          strategies: ['content-api-token'],
          scope: ['api::user-event.user-event.checkin'],
        },
      },
    },
  ],
};
