import type { NextConfig } from 'next'

/*
 * Security headers. CSP is deliberately absent for now — a strict policy needs
 * to run in Content-Security-Policy-Report-Only first, because Next.js inline
 * styles, next/image and Vercel Analytics can each trip it and break the page
 * silently. Add it once the violation report is clean.
 */
const securityHeaders = [
  // Stop the site being framed (clickjacking).
  { key: 'X-Frame-Options', value: 'DENY' },
  // Don't let browsers second-guess declared content types.
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Send the origin but not the path to other sites.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Deny browser features the site has no use for.
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  // Belt and braces alongside Vercel's own HSTS.
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
]

const nextConfig: NextConfig = {
  /*
   * Development only. Next blocks cross-origin requests to dev resources by
   * default, so opening the dev server from a phone on the LAN loads the HTML
   * but never finishes hydrating — the page renders and nothing is clickable.
   * Wildcards cover the local subnet so this survives a DHCP lease change.
   * Has no effect on production.
   */
  allowedDevOrigins: ['192.168.0.15', '192.168.0.*', '192.168.1.*', '*.local'],

  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
