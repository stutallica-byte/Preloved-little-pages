// Temporary closure at the website edge; no stock or authentication changes.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();
    if (/^\/(?:admin(?:\/|$|\.html$)|_astro\/)/.test(path)) return env.ASSETS.fetch(request);
    if (/\.(?:webp|png|jpg|jpeg|gif|svg|ico|css|js|woff2?)$/.test(path) && !path.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Shop temporarily closed', {status:503,headers:{'Cache-Control':'no-store'}});
    const holding = new URL('/coming-soon/', url);
    const response = await env.ASSETS.fetch(new Request(holding, {method:request.method}));
    const headers = new Headers(response.headers);
    headers.set('Cache-Control','no-store');
    headers.set('X-Robots-Tag','noindex');
    return new Response(response.body,{status:503,headers});
  }
};