/* ============================================================
   Edge Worker: one canonical host
   ============================================================
   www.nakolaexpertsystems.com served a full copy of the site, so search
   engines saw two versions of every page. Redirect it permanently to the
   bare domain (same path and query); serve everything else from the
   static build. Hashed files under /assets/, /brand/ and /videos/ skip
   this Worker entirely (see run_worker_first in wrangler.toml). */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice('www.'.length);
      url.protocol = 'https:'; // straight to the final URL, no extra http hop
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
