/**
 * Custom event routes, kept separate from the default
 * `factories.createCoreRouter` routes in routes/event.ts.
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/events/:eventDocumentId/seats',
      handler: 'event.seats',
      config: {
        // Public - shown on the invitation/landing screen before login
        // ("X seats left"), and safe to expose since it's just a count,
        // no personal data.
        auth: false,
      },
    },
  ],
};
