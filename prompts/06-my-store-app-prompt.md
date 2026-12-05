# PROMPT 6 - My Store app brief

Build "My Store" for Webdroid: the user sets a GitHub username + repository (Settings -> My Store); the app reads `store.json` from that public repo, lists every app, DOWNLOADS the app's html/css/js/assets, then shows an INSTALL step; after installing, the app appears on the home screen; long-press on the home icon shows App info (version, size, source, permissions) and Uninstall. Updates are offered when the version in store.json changes.

Rules: validate every name and path (no traversal), cap file and total sizes, show real errors (404, network, invalid manifest), run installed apps in a sandbox with explicit permissions, never run code from the repository with access to Webdroid's data or the native bridge.
