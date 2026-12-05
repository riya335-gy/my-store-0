# PROMPT 1 - Create a new app for My Store

Copy everything below the line into an AI assistant. Replace the two {{...}} placeholders.

---

You are a senior front-end engineer. Create a complete, working app package for Webdroid "My Store".

APP NAME: {{APP NAME}}
WHAT IT DOES: {{DESCRIBE THE APP IN 3-6 SENTENCES: features, screens, data it keeps}}

HARD REQUIREMENTS
1. Plain HTML, CSS and JavaScript only. No build step, no npm, no frameworks that need compiling, no ES module imports. Everything must work offline. No external CDNs unless I ask.
2. Follow the package format below EXACTLY. Output every file in full, each in its own code block headed with its path, in this order: store.json entry, manifest.json, index.html, style.css, app.js, then any other files. Do not abbreviate with "..." and do not leave TODOs.
3. The UI must be English, mobile-first (360-430 px wide), dark theme by default with a light theme through `prefers-color-scheme`, rounded corners, smooth short animations, large touch targets (44 px), no horizontal scrolling.
4. The app runs inside a sandboxed iframe (see rules). Use only the host APIs that exist: `Webdroid.openUrl(url)` and `Webdroid.toast(text)`, and only declare permissions you really use. Keep user data in `localStorage` (declare `storage`).
5. Be honest in the UI: never show features that are not implemented, never fake data, never claim an official/native app if it is a website shortcut.
6. Security: no `eval`, no `innerHTML` with user text (use `textContent`), validate every input, never send user data to any server.
7. Provide a 192x192 icon as an SVG that I can convert to PNG, plus the exact `manifest.json` `files` list.
8. At the end print a SELF-CHECK: manifest id equals the store.json id; every file referenced from the HTML is in `files`; every `files` entry exists; entry is listed; icon is listed; permissions are minimal; no module imports; no absolute `/` paths.

PACKAGE FORMAT
# Webdroid My Store - package format (schema 1)

## Repository layout (public GitHub repository)
```
store.json                      <- list of apps (repository root)
apps/<folder>/manifest.json     <- one folder per app
apps/<folder>/index.html        <- entry page
apps/<folder>/style.css, app.js, icon.png, ...
```

## store.json
```json
{ "schema": 1, "name": "My Store",
  "apps": [ { "id": "my-app", "name": "My App", "version": "1.0.0",
              "description": "One short sentence.", "icon": "apps/my-app/icon.png", "path": "apps/my-app" } ] }
```
`id`: `^[a-z][a-z0-9-]{1,40}$` (unique, never changes). `version`: change it to publish an update (My Store shows "Update").
`path` and `icon` are relative to the repository root. Use only letters, digits, `.`, `_`, `-`, `/`.

## manifest.json
```json
{ "schema": 1, "id": "my-app", "name": "My App", "version": "1.0.0",
  "description": "One short sentence.", "author": "you",
  "entry": "index.html", "icon": "icon.png",
  "permissions": ["openUrl", "storage", "toast"],
  "files": ["index.html", "style.css", "app.js", "icon.png"],
  "statusBar": { "background": "#101418", "color": "#ffffff" } }
```
- `files` must list EVERY file the app uses (max 300; 5 MB each; 25 MB total). Only these extensions are allowed:
  html css js mjs json png jpg jpeg gif webp svg ico woff woff2 ttf otf mp3 mp4 webm ogg wav txt md.
- `icon`: png/jpg/webp, at most 150 KB, square, 192x192 recommended.
- `permissions` (all optional): `openUrl` = open an https link in the browser, `storage` = keep its own data, `toast` = show a short message.

## How an installed app runs (important for what you can build)
- In a sandboxed iframe with an opaque origin: it CANNOT read Webdroid's data, call the Android bridge, open popups or navigate away.
- Stylesheets, scripts, images and media referenced from index.html are inlined at launch. Keep references relative (`style.css`, `img/logo.png`).
- `<script type="module">` with relative `import` is NOT supported; use classic scripts.
- `fetch('data.json')` of a packaged file works (served from the package). Other `fetch` calls must be `https://`.
- `localStorage` works but is replaced by a Webdroid-managed store (needs the `storage` permission to persist; ~1 MB).
- `Webdroid.openUrl(url)` (needs `openUrl`, https only) and `Webdroid.toast(text)` (needs `toast`) are the only host APIs.
- Content-Security-Policy allows inline scripts/styles and scripts only from cdnjs.cloudflare.com and cdn.jsdelivr.net. Prefer no CDN so the app works offline.
- No camera, microphone, files or Android access. If you need those, build a built-in Webdroid app instead.

OUTPUT FORMAT: first a 3-line summary, then the files, then the self-check. Nothing else.
