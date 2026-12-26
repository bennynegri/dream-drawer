# Dream Drawer v7 — launch candidate

Dream Drawer v7 is a local-first bilingual PWA with optional Supabase cloud sync. It includes curated and custom Edits, image upload and framing, savings goals, contributions, unlock decisions, Shelf history, backup import/export, privacy controls and installable app assets.

## Run locally

From this folder:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. Without Supabase configuration the app remains fully usable and stores everything on the device.

## Configure Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Enable email OTP / magic-link authentication and add the production Netlify URL to the allowed redirect URLs.
4. Put the project URL and **publishable** key in `config.js`.
5. Never add a secret key or service-role key to `config.js`, GitHub, Netlify's public files or the Android package.
6. Deploy `supabase/functions/delete-account` with JWT verification enabled.
7. Test with two accounts and verify that neither account can read the other's `user_states`, `events` or Storage objects.

The app uploads product images to the private `product-images` bucket, stores only paths in the cloud state, and creates time-limited signed URLs when loading.

## Before public release

- Replace `[INSERT DEVELOPER PRIVACY EMAIL]` in `privacy.html` and `delete-account.html`.
- Confirm the Data Safety declaration matches the final configuration.
- Add the production domain to Supabase Auth redirect URLs.
- Test magic-link sign-in, sync, sign-out and deletion on a physical Android device.
- Capture Google Play screenshots and complete the content-rating questionnaire.
- Run a closed Google Play test with the required tester count and duration.

## Updating the app

Most UI and logic updates go live when the Netlify site is deployed. A new Android bundle is required when the native wrapper, app identity, permissions, icons or Play configuration changes.

## Data behavior

- Signed out: local browser/app storage only.
- Signed in: local-first state plus Supabase cloud backup.
- Analytics: off by default and opt-in only.
- No bank connection, transfers, investment service or verification of savings.
