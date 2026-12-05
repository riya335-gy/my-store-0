<<<<<<< HEAD
# Webdroid Store Pack

1. `store-repo/` - upload the CONTENTS of this folder to a new PUBLIC GitHub repository (repository root must contain `store.json` and `apps/`).
   On github.com: New repository -> Add file -> Upload files -> drag everything inside `store-repo/` -> Commit.
2. In Webdroid: Settings -> My Store -> enter your GitHub username, the repository name and the branch (usually `main`) -> Save -> Test connection.
3. Open My Store -> Download -> Install. The app appears on the home screen. Long-press it for App info / Uninstall.

The nine apps (YouTube, Spotify, Instagram, GitHub, GitLab, Yahoo, DuckDuckGo, Vercel, Microsoft Edge) are honest WEBSITE SHORTCUTS written in plain HTML/CSS/JS:
they open the official website in your browser. They are not clones and not the official apps.

`prompts/` - text prompts: 01 creates new store apps, 02 extends Webdroid itself, 03-06 are the briefs for Camera, Gallery, Private Safe and My Store. `STORE_FORMAT.md` documents the package format.
Add a new app: create `apps/<id>/` with its files + manifest.json, add one entry to `store.json`, commit. Bump `version` to publish an update.
=======
# my-store-0
>>>>>>> 04e7bd19ab6b7fcfbc9f2ac3133ada470d6eb49e
