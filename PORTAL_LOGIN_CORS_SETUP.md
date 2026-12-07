# Portal Login CORS Fix Setup

This guide deploys the `portal-login` Edge Function CORS fix. The function now allows `x-supabase-api-version` in browser preflight requests.

## Deploy the function

Open a terminal in this project folder and sign in to the Supabase CLI if needed:

```sh
supabase login
```

Deploy `portal-login` to the Supabase project used by `supabase-config.js`:

```sh
supabase functions deploy portal-login --no-verify-jwt --project-ref ixaxvcinbbbqriylqcvi
```

`portal-login` must have gateway JWT verification disabled because sign-in calls it before the user has a session. The project config already sets `verify_jwt = false`; the CLI flag makes that requirement explicit for this deployment.

The function reads Supabase's injected `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_SECRET_KEYS` values. It uses the `default` entry in `SUPABASE_SECRET_KEYS` for Auth IP forwarding. Make sure the project has a server-side Secret API key in **Project Settings → API Keys**. Supabase exposes it to Edge Functions automatically; do not try to add a custom secret named `SUPABASE_SECRET_KEY`, because Supabase reserves the `SUPABASE_` prefix. Keep secret keys out of browser code and Git.

The function also verifies student email status with Firebase before returning a Supabase session. Set `FIREBASE_WEB_API_KEY` to a server-use Firebase API key with **Application restrictions: None** and **API restrictions: Identity Toolkit API + Token Service API**. Do not reuse the `auth.js` browser key if it is restricted to web referrers; the Edge Function sends no browser referrer and Firebase will return 403. See [EMAIL_VERIFICATION_SETUP.md](EMAIL_VERIFICATION_SETUP.md) for key creation steps. Supabase Auth email confirmations must also stay enabled so unconfirmed portal accounts cannot get sessions through the Auth API directly.

## If the `OPTIONS` request returns HTTP 500

The `OPTIONS` handler is designed to return before checking login secrets. A 500 on preflight therefore points to a deployed runtime/startup problem; check **Supabase Dashboard → Edge Functions → portal-login → Logs** for the matching request. If preflight succeeds but the `POST` returns 503, check that `FIREBASE_WEB_API_KEY` is set and the project has a Secret API key available in the injected `SUPABASE_SECRET_KEYS.default`. Supabase provides updated function secrets immediately, so no redeploy is needed after changing secrets. Never paste service-account or Supabase secret keys into browser code or a public chat.

If both secrets are present, use the function log's error message to find the cause; the browser's CORS message alone does not identify why the server returned 500.

## Confirm the fix

1. Open the deployed site and open browser Developer Tools → **Network**.
2. Try signing in with your own account.
3. Select the `portal-login` request and confirm the `OPTIONS` preflight succeeds (HTTP 200 or 204).
4. Check the preflight response's `Access-Control-Allow-Headers` includes `x-supabase-api-version`, then confirm the following `POST` request runs.
5. With a student account whose Firebase email is still unverified, confirm login is rejected (HTTP 403) and no session is returned. After verifying that test account's email, sign in and confirm it succeeds.

The Vercel Content Security Policy already allows connections to `https://*.supabase.co`, so this change does not require a CSP edit. If a CSP error remains, check the blocked URL in the console and make sure its host is allowed by the deployed site's `connect-src` policy. If the preflight still fails, confirm the function deployed to the same project ref and inspect the `OPTIONS` response status and headers in Network.

## Project copies

The same CORS change is present in the main project and in `github-push-confession-comments`. Deploy from the copy connected to the Supabase project you intend to update.
