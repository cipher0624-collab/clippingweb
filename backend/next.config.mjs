import { fileURLToPath } from 'node:url';

const production = process.env.NODE_ENV === 'production';
const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Content-Security-Policy', value: "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'" },
  ...(production ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }] : []),
];

const nextConfig = {
  poweredByHeader: false,
  turbopack: { root: projectRoot },
  async headers() { return [{ source: '/:path*', headers: securityHeaders }]; },
};

export default nextConfig;
