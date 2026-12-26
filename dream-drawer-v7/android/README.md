# Android / Google Play wrapper

Dream Drawer v7 is prepared to be wrapped as a Trusted Web Activity after the production domain and Play signing certificate are known.

## Required values

- Production hostname, without `https://`
- Android package name, for example `com.dreamdrawer.app`
- Play App Signing SHA-256 certificate fingerprint

## Release path

1. Deploy v7 to the final HTTPS domain.
2. Verify the PWA manifest and service worker with Lighthouse.
3. Generate the Android project with Bubblewrap using `twa-manifest.example.json` as the value checklist.
4. Build and sign an Android App Bundle (`.aab`).
5. Add the real Digital Asset Links file at `/.well-known/assetlinks.json` on the same domain.
6. Upload the bundle to the Google Play closed-testing track.

Do not publish the example files unchanged. The SHA-256 fingerprint is generated only after Play App Signing or the release key exists.
