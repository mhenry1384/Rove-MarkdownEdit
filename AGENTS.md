# Rove MarkdownEdit

Read and follow the shared rules in [../../dotfiles/AGENTS.md](../../dotfiles/AGENTS.md) first (git, release builds, version bumps, installers, debug builds). This file only has what is specific to this project.

## Version number

- Version scheme: bump the patch version (`0.1.1` -> `0.1.2`), not the single-integer scheme.
  Update `package.json`, `src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml` (the build
  updates `Cargo.lock`).
- On Mac, never change the version for a release build.

## Rebuilding the release exe (Windows)

- The running exe is `rove-markdownedit.exe`.
- After changing the icon (`pnpm exec tauri icon app-icon.png`), delete `src-tauri/target/release/build/rove-markdownedit-*` before building; otherwise cargo keeps the old icon embedded in the exe.
- The Start menu shortcut and the `.md` association point at `src-tauri/target/release/rove-markdownedit.exe` (set up by `scripts/register.ps1`), so a rebuild is all that's needed.

## Rebuilding the release app (Mac)

- The `.app` bundle is required because the `.md` association needs the bundle's Info.plist.
- The app is written to `src-tauri/target/release/bundle/macos/Rove MarkdownEdit.app`. The `Rove MarkdownEdit.app` symlink in the repo root and the `.md`/`.markdown` association point there, so a rebuild is all that's needed.
- Quit the running app gracefully before rebuilding (`osascript -e 'quit app "Rove MarkdownEdit"'`) so it saves the open file, and start it again afterwards.
