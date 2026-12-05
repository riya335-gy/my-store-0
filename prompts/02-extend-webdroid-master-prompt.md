# PROMPT 2 - Add or change a BUILT-IN Webdroid app (for an AI coding session)

Paste this at the start of a session together with your Webdroid ZIP.

---

Act as a senior web and Android developer. I am giving you my Webdroid ZIP. Inspect every file first, then make the change I describe at the end. Preserve all existing features and the folder layout (it must stay importable into HopWeb: web files at the ZIP root, `.hopweb/` present).

ARCHITECTURE YOU MUST RESPECT
- `Launcher.html` hosts every app in an iframe. Built-in apps are listed ONLY in `js/registry.js` (id, name, icon, url, colors). The dock and home screen are generated from it. Apps installed from My Store are drawn by the launcher from localStorage key `wd.store.installed`.
- `js/wd-core.js` is the shared runtime: `WD.fs` (list/stat/mkdir/writeBlob/readBlob/rename/move/remove/url/pickFiles/pickFolder/exportFile/usage), `WD.apk`, `WD.app` (openUrl/dial/sms/isInstalled/launch), `WD.secrets`, `WD.safe`, `WD.ui` (statusBar, toast, switchActivity, goBack, refreshLauncher). It works in two modes: `native` (inside `android-native/`) and `browser` (IndexedDB). Never call native methods directly; add them to the bridge protocol (`docs/BRIDGE_PROTOCOL.md`) and to a Java module.
- Native side: `android-native/` Java files `WebAppBridge` (router + origin check), `FileStorageBridge`, `ApkManager`, `ApkInstallBridge`, `ApkBuildBridge`, `AppManager`, `SafeBridge`, `StorageResponder`, `MainActivity`. The bridge exists only for pages from `https://appassets.androidplatform.net`. Do not use `addJavascriptInterface`.
- All user-facing text is English. Styling uses `css/wd-ui.css` (dark by default, follows `localStorage.darkTheme`). Apps set the status bar with `WD.ui.applyTheme(...)`.
- Tests: `tests/` (Node + jsdom + fake-indexeddb). Update or add tests for every change and run them.

RULES
- Do not invent Android or HopWeb APIs. If something cannot be done in a WebView (for example RAW/DNG capture, real portrait depth, ML models without a bundled model), say so in the UI and docs instead of faking it.
- Never present untested features as working. At the end report: what you changed, which checks you ran (compile Java against android.jar, XML/JSON/JS syntax, tests), and what you could not verify.
- Deliver the complete updated ZIP with a verified file structure. No placeholder buttons.

MY CHANGE REQUEST:
{{DESCRIBE THE NEW APP OR CHANGE}}
