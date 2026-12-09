// Serves the SPA shell (index.html) with a real 200, for the few routes
// whose exact slug can only be resolved client-side: /proposal, /agreement,
// /questions, /mailbox-request.
//
// This used to be a public/_redirects wildcard rewrite ("/proposal/*
// /index.html 200"), which turned out to be unreliable in production:
//   1. Cloudflare's own redirect-rule parser flags a wildcard rule whose
//      destination is /index.html as a potential infinite loop (it assumes
//      stripping /index.html back down could re-trigger the same rule) and
//      silently drops it -- confirmed directly via `wrangler pages dev`'s
//      own startup warning ("Infinite loop detected in this rule and has
//      been ignored"), which is the same check Cloudflare Pages itself
//      applies at deploy time, not just a local-dev quirk.
//   2. Separately, Cloudflare's own docs are explicit that _redirects rules
//      are never applied to a request a Pages Function already handled --
//      and this project's Functions default to intercepting every route
//      with no custom _routes.json, so even a rule that parsed fine would
//      never have been reached. Both together are why every proposal/
//      agreement/questionnaire/mailbox-request link was coming back as a
//      real HTTP 404 instead of the SPA page.
//
// A Function is the one mechanism guaranteed to work here, so each of
// these routes now gets its own catch-all Function
// (functions/proposal/[[path]].ts etc.) that delegates to this helper
// instead of depending on _redirects at all.
//
// env.ASSETS.fetch() is Cloudflare Pages' own documented way for a
// Function to fall back to normal static-asset serving. We fetch "/"
// specifically, not the original dynamic path, so it always resolves to
// the real built index.html rather than re-hitting the same unmatched path.
export interface SpaShellEnv {
  ASSETS: Fetcher;
}

export async function serveSpaShell(request: Request, env: SpaShellEnv): Promise<Response> {
  const shellUrl = new URL("/", request.url);
  const asset = await env.ASSETS.fetch(shellUrl.toString());
  const headers = new Headers(asset.headers);
  // These are private/transactional pages: kept out of search even though
  // they're served as the shared SPA shell (previously a public/_headers
  // rule, moved here for the same reason the rewrite itself moved).
  headers.set("x-robots-tag", "noindex, nofollow");
  return new Response(asset.body, { status: 200, headers });
}
