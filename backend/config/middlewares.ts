import type { Core } from '@strapi/strapi';

// @todo if we need to access env in future
// const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => ([
const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  // @todo if we need granular security config
  // { name: 'strapi::security',
  //   config: {
  //     contentSecurityPolicy: {
  //       useDefaults: true,
  //       directives: {
  //         'connect-src': ["'self'", 'https:'],
  //         'img-src': ["'self'", 'data:', 'blob:', 'dl.airtable.com', env('STRAPI_AZURE_STORAGE_URL', '*')],
  //         'media-src': ["'self'", 'data:', 'blob:', env('STRAPI_AZURE_STORAGE_URL', '*')],
  //         upgradeInsecureRequests: null,
  //       },
  //     },
  //   },
  // },
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  // `includeUnparsed` keeps the raw request body available (see
  // Symbol.for('unparsedBody') on ctx.request.body) so the LINE webhook
  // handler can verify the X-Line-Signature HMAC against the exact bytes
  // LINE sent, instead of a JSON.stringify of the re-parsed body.
  {
    name: 'strapi::body',
    config: {
      patchKoa: true,
      includeUnparsed: true,
    },
  },
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
