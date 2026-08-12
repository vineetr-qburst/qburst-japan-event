/**
 * auth router
 *
 * Not a `factories.createCoreRouter` since `auth` has no content-type -
 * this only exposes the LINE Login exchange endpoint.
 */

export default {
  routes: [
    {
      method: 'POST',
      path: '/auth/line-login',
      handler: 'auth.lineLogin',
      config: {
        auth: false,
      },
    },
  ],
};
