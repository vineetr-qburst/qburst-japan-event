/**
 * Custom attendee routes ("my profile"), kept separate from the default
 * `factories.createCoreRouter` routes in routes/attendee.ts.
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/me',
      handler: 'attendee.me',
      config: {
        auth: { strategies: ['line-jwt'] },
      },
    },
    {
      method: 'PUT',
      path: '/me',
      handler: 'attendee.updateMe',
      config: {
        auth: { strategies: ['line-jwt'] },
      },
    },
  ],
};
