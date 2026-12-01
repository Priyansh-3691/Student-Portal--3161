# Firebase API Key Setup for Supabase Login

Use this guide when `portal-login` logs `Requests from referer <empty> are blocked`. The Edge Function calls Firebase from a server, so the browser's referrer-restricted API key cannot be used for that call.

## 1. Create a server-use key

1. Open Google Cloud Console and select the Firebase project `mgm-coet-unoffical`.
2. Go to **APIs & Services → Credentials → Create credentials → API key**.
3. Open the new key's settings.
4. Set **Application restrictions** to **None**. The request comes from Supabase, not the browser.
5. Under **API restrictions**, select **Restrict key** and allow only **Identity Toolkit API** and **Token Service API**.
6. Save the key. Keep the existing browser key in `auth.js` unchanged.

Firebase API keys identify a project; they do not verify a user's identity. Restrict this key to the Firebase Auth APIs above. See [Firebase's API key guidance](https://firebase.google.com/docs/projects/api-keys).

## 2. Set the key in Supabase

In the Supabase project `ixaxvcinbbbqriylqcvi`, open **Edge Functions → Secrets** and set:

- **Name:** `FIREBASE_WEB_API_KEY`
- **Value:** the new server-use API key from step 1

Do not set this in Vercel or replace the browser key. Supabase function secrets take effect immediately; a secret-only update does not require redeploying `portal-login`.

## 3. Check login

- A verified student account should pass the Firebase check and continue signing in.
- An unverified student account should receive HTTP 403 with an email-verification message.
- If the Edge Function still logs `referer <empty> are blocked`, verify that the secret is in the correct Supabase project and that its value is the new key, not the key from `auth.js`.
