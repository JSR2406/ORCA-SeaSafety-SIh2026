/** Reviewer build never proxies or contacts the legacy operational backend. */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: [
      {key:'X-Content-Type-Options',value:'nosniff'},
      {key:'X-Frame-Options',value:'DENY'},
      {key:'Referrer-Policy',value:'no-referrer'},
      {key:'Strict-Transport-Security',value:'max-age=31536000; includeSubDomains'},
      {key:'Permissions-Policy',value:'camera=(), geolocation=(), microphone=()'},
      {key:'Content-Security-Policy',value:"default-src 'self'; script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : "") + "; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; media-src 'none'; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"}
    ]}]
  },
  async redirects() {
    return [
      {source:'/marine-explorer',destination:'/marine-map',permanent:true},
      {source:'/mobile-view',destination:'/mobile',permanent:true},
      {source:'/route-planner',destination:'/routes',permanent:true},
      {source:'/scenario-lab',destination:'/scenarios',permanent:true},
      {source:'/knowledge-center',destination:'/knowledge',permanent:true},
    ]
  }
}
export default nextConfig

