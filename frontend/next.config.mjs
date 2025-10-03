import withPWA from 'next-pwa';

const withPwa = withPWA({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development'
});

const nextConfig = withPwa({
  reactStrictMode: true,
  experimental: { typedRoutes: true },
  i18n: { locales: ['en', 'ar'], defaultLocale: 'en', localeDetection: true }
});

export default nextConfig;



