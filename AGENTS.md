# Rove MarkdownEdit

## Git branches

- Always make changes directly in `main` unless the user says otherwise. Don't create a feature branch without being asked, and if you find yourself on another branch, say so before committing.

## Version number

- On Windows, every time you do a release build and there are uncommitted changes (check `git status`), increment the patch version first. Update it in `package.json`, `src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml` (the build updates `Cargo.lock`).
- If the working tree is clean, build without changing the version.
- On Mac, never change the version for a release build.

## Rebuilding the release exe (Windows)

- Build with `pnpm tauri build --no-bundle`. Don't build the installer.
- You can always kill a running `rove-markdownedit.exe` to do a release build (Windows locks the exe while it runs), then start it again afterwards. Assume whatever is open is saved or unimportant, and don't stop to ask.
- After changing the icon (`pnpm exec tauri icon app-icon.png`), delete `src-tauri/target/release/build/rove-markdownedit-*` before building; otherwise cargo keeps the old icon embedded in the exe.
- The Start menu shortcut and the `.md` association point at `src-tauri/target/release/rove-markdownedit.exe` (set up by `scripts/register.ps1`), so a rebuild is all that's needed.

## Rebuilding the release app (Mac)

- Build with `pnpm tauri build --bundles app`. This builds only the `.app` (no DMG); the `.md` association needs the bundle's Info.plist.
- The app is written to `src-tauri/target/release/bundle/macos/Rove MarkdownEdit.app`. The `Rove MarkdownEdit.app` symlink in the repo root and the `.md`/`.markdown` association point there, so a rebuild is all that's needed.
- Quit the running app before rebuilding (e.g. `osascript -e 'quit app "Rove MarkdownEdit"'`) so it saves the open file, and start it again afterwards.

## Debug Builds

- Don't build debug versions (`pnpm tauri dev`, `cargo build`, `cargo run`, or anything else that
  writes to `src-tauri/target/debug/`) unless the user explicitly asks for one, or you need a debug
  build to track down an issue. Use release builds otherwise.
