# Email Verification Setup

This guide configures and deploys the email-verification checks for student sign-in. The `portal-login` Edge Function checks the student's Firebase email status before returning a Supabase session.

## 1. Enable Supabase email confirmation

In the Supabase Dashboard for project `ixaxvcinbbbqriylqcvi`, open **Authentication → Sign In / Providers → Email** and enable **Confirm email**. This prevents an unconfirmed Supabase account from signing in directly through the Auth API.

## 2. Create a Firebase API key for the Edge Function

The existing key in `auth.js` is restricted to website referrers. The Edge Function has no browser referrer, so Firebase rejects it with `Requests from referer <empty> are blocked` and login returns 503. Keep the existing browser key unchanged and create a separate key for the server request:

1. In Google Cloud Console, select the Firebase project `mgm-coet-unoffical` and open **APIs & Services → Credentials**.
2. Select **Create credentials → API key**.
3. Under **Application restrictions**, select **None**. The function runs on Supabase and cannot send your website's referrer.
4. Under **API restrictions**, choose **Restrict key** and allow only **Identity Toolkit API** and **Token Service API**.
5. Save the key. In Supabase, open **Edge Functions → Secrets** and set `FIREBASE_WEB_API_KEY` to this new key.

Firebase API keys identify the Firebase project; they do not authenticate a user. Keep this server-use key restricted to the Auth APIs above, and do not change the browser key's restrictions. Do not use a Firebase service-account key here. Supabase provides its own API secret keys through `SUPABASE_SECRET_KEYS`; do not create a custom secret with a `SUPABASE_` name. [Firebase API key guidance](https://firebase.google.com/docs/projects/api-keys)

## 3. Deploy the login function

From this project folder, sign in to the Supabase CLI if needed, then deploy:

```sh
supabase login
supabase functions deploy portal-login --no-verify-jwt --project-ref ixaxvcinbbbqriylqcvi
```

The function uses Firebase Auth's password sign-in and account lookup endpoints to confirm `emailVerified` before returning the Supabase session. [Firebase Auth REST API](https://firebase.google.com/docs/reference/rest/auth)

## 4. Deploy the frontend

Deploy the same project copy configured as the Vercel project's root. The frontend checks the returned session's email confirmation status and clears unconfirmed sessions.

## 5. Confirm the behavior

1. In browser Developer Tools → **Network**, sign in using a student account whose Firebase email is not verified. The `portal-login` POST should return **403**, and the response should not contain a session.
2. Verify that test account's email and try again. Sign-in should succeed.
3. If sign-in returns **503**, check **Supabase Dashboard → Edge Functions → portal-login → Logs** and confirm `FIREBASE_WEB_API_KEY` uses the new server-use key, not the referrer-restricted browser key.

Supabase function secrets take effect immediately. Redeploy the function after code changes; a secret-only change does not require redeployment.
