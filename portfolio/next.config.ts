import type { NextConfig } from 'next';

const isDev = process.argv.indexOf('dev') !== -1;
const isBuild = process.argv.indexOf('build') !== -1;
let veliteBuild: Promise<unknown> | undefined;

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  transpilePackages: ['@mep-agency/next-iubenda'],
  typescript: {
    ignoreBuildErrors: true
  },
  async headers() {
    return [
      {
        source:
          '/((?!api|favicon.ico|icon0.svg|icon1.png|apple-icon.png|manifest.json|robots.txt|sitemap.xml).*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: ["font-src 'self'"].join('; ')
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          }
        ]
      }
    ];
  }
};

export default async function config(): Promise<NextConfig> {
  if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
    process.env.VELITE_STARTED = '1';
    veliteBuild = import('velite').then(({ build }) =>
      build({ watch: isDev, clean: !isDev })
    );
  }

  await veliteBuild;
  return nextConfig;
}
