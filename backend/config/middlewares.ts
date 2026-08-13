import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => [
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
  {
    name: 'strapi::cors',
    config: {
      // Comma-separated allow-list, e.g.
      // CORS_ORIGINS=http://localhost:5173,https://your-liff-domain.example.com
      // Falls back to the local LIFF dev server if unset.
      origin: [
        ...new Set([
          ...env.array('CORS_ORIGINS', []),
          'http://localhost:3000',
          'http://localhost:5173',
          'http://localhost:5174',
        ]),
      ],
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
    },
  },
  {
    name: 'global::rate-limit',
    config: {
      enabled: env.bool('RATE_LIMIT_ENABLED', true),
      windowMs: env.int('RATE_LIMIT_WINDOW_MS', 60_000),
      max: env.int('RATE_LIMIT_MAX', 100),
      pathPrefix: env('RATE_LIMIT_PATH_PREFIX', '/api'),
    },
  },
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
