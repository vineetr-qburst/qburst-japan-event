/**
 * line router
 *
 * Not a `factories.createCoreRouter` since `line` has no content-type -
 * this only exposes the Messaging API webhook endpoint.
 */

export default {
  routes: [
    {
      method: 'POST',
      path: '/line/webhook',
      handler: 'line.webhook',
      config: {
        // Unauthenticated by Strapi's auth layer - the controller verifies
        // the X-Line-Signature header itself instead.
        auth: false,
      },
    },
  ],
};
