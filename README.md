# Photo Collage

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-photo-collage/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-photo-collage/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-photo-collage/)

[日本語版 README](README.ja.md)

Combine 2–20 photos into one image. Photo Collage suggests layouts based on the shape of each photo. Adjust the framing and save a JPEG, PNG, or WebP without uploading your photos.

## 🚀 Live demo

### [Open Photo Collage on GitHub Pages](https://ttomohisa.github.io/htmlapps-photo-collage/)

GitHub Pages delivers the initial HTML. After it loads, photo decoding, thumbnail generation, layout calculation, editing, preview, and export are processed locally on your device.

[![Photo Collage screenshot](assets/screenshot-en.png)](https://ttomohisa.github.io/htmlapps-photo-collage/)

## Features

On wide screens, edit photos on the left and preview and save on the right. In the single-column tablet view, the photo list appears directly below the picker, before the preview. In short windows, scroll down to reach all the save settings. Desktop also has Undo, Redo, and Start over above the preview. Phones use four tabs without history controls.

- **Photo-aware layout suggestions** — Add 2–20 photos and choose from layouts scored against the actual photo aspect ratios instead of starting from a blank canvas.
- **Compare layouts with your edits** — The suggested layouts show the current crop, zoom, rotation, spacing, and background. Use **More layouts** if you want to see another page.
- **Reorder photos naturally** — Use desktop Drag & Drop, a touch-friendly drag handle, the move buttons, or sort by filename (A–Z / Z–A with natural number ordering).
- **Adjust each photo without a free-form editor** — Rotate by 90° per tap, change crop position, 1×–3× zoom, Fill frame / Show all, or mark one photo as the featured image. The rotation also affects the suggested layouts and saved image.
- **Replace one photo** — Use the two-arrow button on a photo card to put a different picture in the same frame. The other photos stay in place. Canceling or choosing an unreadable file leaves the original intact.
- **Reset one photo’s adjustment** — Return the selected photo to centered Fill at 100% zoom and its original orientation without changing its featured status or order. On desktop, Undo restores the previous adjustment.
- **Finish the canvas quickly** — Start at 4:3 or choose 1:1, 4:5, 9:16, 16:9, 3:2, 4:3, or a custom ratio, then adjust spacing, outer margin, background, transparency, and rounded corners.
- **Export from the original photos** — Save as JPEG, PNG, or WebP at 1080, 2160, 4096px, or a custom long-side size.
- **Cancel photo imports safely** — Stop a pending batch without changing existing photos, edits, or Undo / Redo. Failed filenames stay visible even if none load, and selecting again replaces only the pending batch.
- **Undo and redo safely** — Keep up to 50 edit steps, including filename sorting, rotations, replacements, reorder, layout, crop, finish settings, and export settings.
- **Inspect before saving** — On a phone, open **Enlarge preview** on the Save tab to zoom and pan without changing the output file.
- **Fully local processing** — No account, runtime CDN, remote font, analytics, telemetry, or external API is required by the app.

## Quick start

### Use the web demo

Just [open the demo](https://ttomohisa.github.io/htmlapps-photo-collage/). No installation or account is required.

### Use the downloadable single HTML

1. Download [photo-collage.html](https://github.com/ttomohisa/htmlapps-photo-collage/blob/main/photo-collage.html).
2. Open it in a current Chrome, Edge, Firefox, or Safari.
3. Add your photos and save the finished collage locally.

### Build the standalone files

1. Download or clone this repository.
2. On Windows, run `build-standalone.bat`.
3. The build creates:
   - `dist/index.html` — readable self-contained HTML
   - `dist/index.self-extract.html` — gzip self-extracting single HTML
   - `photo-collage.html` — readable root copy
4. Copy the generated HTML wherever you want to use it.

The app itself does not require Python, Node.js, a local web server, or an installed desktop application.

Failed image decodes do not occupy one of the 20 photo slots: the app checks later files until it has loaded the available number of photos. It reports any files skipped after reaching the limit. Edits and export settings are temporarily locked while the image is being created; they become available again afterward. Changing the collage clears the previous export result shown in the editor.

## Usage

1. Select **Choose photos** and pick 2–20 JPEG, PNG, or WebP photos. On desktop, you can also drop them into the photo area.
2. Reorder photos manually or sort by filename (A–Z / Z–A). The circular arrow on a card rotates the photo 90° clockwise in the suggested layouts and saved image. Use **Replace photo** to put another photo in the same frame.
3. Choose a suggested layout. **More layouts** appears only when there are more than six choices. It selects the first layout on the next page.
4. In **Fill frame**, drag a photo in the preview or use **Zoom** to adjust the crop. Choose **Show all** to keep the entire photo in view. **Make this photo larger** favors layouts that give the selected photo more space.
5. Adjust the canvas ratio, photo spacing, outer margin, background, transparency, and rounded corners.
6. Choose JPEG, PNG, or WebP, then set the output resolution and quality.
7. Edit the output filename if needed and select **Save image**.

Check your browser’s downloads for the saved file. Edits clear the last export details, as do Undo and Redo on desktop. Switching languages updates the progress, results, and any visible notification without restarting the export.

While photos load, select **Cancel import** to keep your current collage. A new selection stops the pending batch. Unsupported or damaged files are listed by name; valid photos from the same completed batch are still added. A cancelled or wholly failed batch does not clear the last export details.

Use **Reset photo adjustment** to reset only the selected photo, or **Undo** on desktop to restore its previous adjustment. It is unavailable when the photo is already at its defaults or while exporting.

The default canvas ratio is **4:3**. Transparent background is available for PNG export. When you replace a photo, its frame, zoom, and display mode stay in place. The new photo starts in its own orientation, and the app keeps the old crop center as closely as the new image allows.

Open **? → How to use & notes → About this app** for the version, MIT license text, and UTC build time. The desktop footer also links to the source on GitHub.

### Keyboard shortcuts (desktop)

| Shortcut | Action |
| --- | --- |
| `Ctrl` / `⌘` + `Z` | Undo |
| `Ctrl` / `⌘` + `Shift` + `Z` | Redo |
| `Ctrl` + `Y` | Redo |
| `←` / `→` / `↑` / `↓` on the focused preview | Reposition the selected Fill photo |
| `Shift` + arrow key | Reposition the selected photo by a larger step |
| `Esc` | Close an open dialog |

## Smartphone workflow

If a photo is missing from the photo picker, try **Choose from files**. Both pickers filter for JPEG, PNG, and WebP. Use the bottom bar to switch between four pages.

- **Photos** — add, review, rotate, replace, reorder, and remove photos.
- **Layout** — choose a layout and adjust individual photos.
- **Finish** — adjust ratio, spacing, background, transparency, and corners.
- **Save** — tap **Enlarge preview** to check the finished image. Use + and − to zoom, scroll to pan, or tap **Fit to screen** to see the whole image again. Close it, check the save settings, then tap **Save image** in the bottom bar.

Layout, Finish, and Save stay disabled until at least two photos are ready.

[![Photo Collage mobile screenshot](assets/screenshot-mobile-en.png)](https://ttomohisa.github.io/htmlapps-photo-collage/)

## Publish with GitHub Pages

This repository includes a workflow that validates the stable-release regression, builds the standalone HTML, and deploys `dist/` to GitHub Pages.

1. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
2. Push to `main`, or run **Deploy standalone app to GitHub Pages** from the Actions tab.
3. After a successful deployment, the app is available at `https://ttomohisa.github.io/htmlapps-photo-collage/`.

## Automatic tag and GitHub Release

After a push to `main` (including a merged PR) completes the GitHub Pages deployment for the current tip of `main`, the app automatically creates an annotated tag and a GitHub Release for the version in `app.config.json`. The validated release contains `photo-collage.html` and `photo-collage.self-extract.html`. Existing version tags are never moved; publishing a different commit under an existing version fails. Merging remains a manual action.

## Development and build layout

```text
.
├─ src/index.template.html                 # Application source
├─ assets/favicon.svg                      # Canonical favicon + header icon
├─ assets/screenshot.png                   # Japanese desktop screenshot
├─ assets/screenshot-en.png                # English desktop screenshot
├─ assets/screenshot-mobile.png            # Japanese smartphone screenshot
├─ assets/screenshot-mobile-en.png         # English smartphone screenshot
├─ scripts/check-photo-collage-release.cjs # Stable release regression
├─ build-standalone.bat                     # Windows build entry point
├─ build-standalone.ps1                     # Standalone HTML builder
├─ dist/index.html                          # Readable generated app
├─ dist/index.self-extract.html             # Self-extracting generated app
└─ .github/workflows/
   ├─ build-standalone.yml                  # Pull request validation
   └─ deploy-pages.yml                      # GitHub Pages deployment
```

For a full release check on Windows:

```powershell
node .\scripts\check-photo-collage-release.cjs
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-powershell-syntax.ps1
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-repository.ps1
```

See [offline verification](VERIFY_OFFLINE.md) for the Playwright browser checks.

## Privacy and runtime network protection

The generated application keeps selected photos and edit state in the browser session.

- The runtime Content Security Policy contains `connect-src 'none'`.
- There is no runtime CDN, remote font, analytics, telemetry, or external API.
- Selected photos are not uploaded by the app.
- Photos and edit state are not automatically persisted to localStorage, IndexedDB, or Cache Storage.
- Exported images are newly encoded from Canvas. Source EXIF, GPS, camera metadata, and original filenames are not intentionally copied into the exported image.

The GitHub Pages version still needs the initial HTML request. To use the app offline, open the downloaded HTML directly. See the [offline checklist](VERIFY_OFFLINE.md). The optional GitHub link opens an external page only when you follow it.

## Limitations

- 2–20 photos per collage.
- Input: JPEG, PNG, and WebP. HEIC / HEIF is not officially supported.
- No text, stickers, filters, background removal, free placement, arbitrary-angle rotation, cloud project storage, or collaboration.
- Custom canvas ratios are limited to 1:10 through 10:1.
- Export is limited to 8192px on either edge and 32MP total.
- PNG supports transparent background. JPEG is flattened to the selected background color.
- WebP export is available only when the browser supports Canvas WebP encoding.
- Very large source photos can exceed browser or device memory. The app processes photos sequentially and shows a recovery suggestion when resource pressure is detected.
- Reloading or closing the page clears the current photos and edits.

## Dependencies

Photo Collage currently bundles **no third-party runtime library code**. It uses browser-native APIs including File, Blob, Canvas 2D, Pointer Events, and image decoding APIs.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the current notice policy.

## Contributing

Bug reports and feature proposals are welcome through GitHub Issues. See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidance.

## License

Copyright © 2026 ttomohisa

Licensed under the [MIT License](LICENSE).

## Version and licensing

In Help, open **About this app** for the version, UTC build time, full app license and source address. This works even in a saved HTML file with no connection. **Copy version info** copies only public build details. Input and filenames stay out of the clipboard.

## v1.1.6

Notifications follow the selected language and appear above the bottom bar on phones so you can check the preview. You can tap or click through the notification text.
