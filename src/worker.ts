interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

export default {
  fetch(request: Request, env: Env): Promise<Response> | Response {
    const url = new URL(request.url);

    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request).then((response) => {
      if (request.method !== 'GET' || response.status !== 200) return response;

      const headers = new Headers(response.headers);
      if (/^\/assets\/.+-[a-z0-9_-]{6,}\.(?:js|css)$/i.test(url.pathname)) {
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (/\.(?:avif|gif|jpe?g|png|svg|webp|woff2?)$/i.test(url.pathname)) {
        headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
      }

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    });
  },
};
