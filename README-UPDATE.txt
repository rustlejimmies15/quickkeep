QuickKeep V3.23 - Offline-first PWA

1. Export your task backup from QuickKeep before updating.
2. Extract this ZIP and upload index.html, service-worker.js, manifest.webmanifest, icon-192.png, icon-512.png to the root of your GitHub Pages quickkeep repository. Replace existing files, commit changes.
3. Once deployed, open QuickKeep online in Waterfox and confirm V3.23. Reload once while online to activate the new service worker.
4. Switch to airplane mode, close and reopen Waterfox, revisit the QuickKeep URL and create a test task. Return online afterward.
5. Back up task data regularly. Browser storage is not a permanent database and may be cleared.

The app shell, task editing and rule-based note parsing are available offline after the initial successful installation. AI is NOT guaranteed offline: the WebLLM runtime is currently imported from a CDN and model caches depend on browser storage. This release deliberately does not claim offline AI support. Existing task data is not migrated or uploaded.

Waterfox may provide only Add to Home Screen rather than a standalone installed PWA. That depends on browser capabilities, not the app manifest alone.

If a stale V3.22 version appears, reload while online, close and reopen Waterfox, and retry. Do not clear site data because that may delete your tasks.
