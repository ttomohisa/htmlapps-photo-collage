# Changelog

## 1.1.6 - 2027-01-01

### Fixed
- Hide More layouts when all candidates fit on one page. On tablets, show the photo list directly below the picker.
- Update visible notifications and the Undo button when switching languages. Use singular English wording for one added, failed, or skipped photo.
- Keep phone notifications above the bottom bar and clear of the collage preview. Apply the JPEG, PNG, and WebP filter to Choose from files.
- Explain rotation, zoom, and featured photos in both languages. Show Undo guidance only where history controls are available.

## 1.1.5 - 2026-12-26

- Status messages stay clear of controls and allow clicks and taps through the message text.

## 1.1.4 - 2026-12-25

### Fixed
- Clear stale output details while cropping and on Undo or Redo. Preserve them when the photo stays in place.
- Update export progress, output details and encoding errors when switching languages. Report download initiation accurately.

## 1.1.3 - 2026-12-25

- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Add a version-only copy action with a manual fallback when clipboard access is denied.

## 1.1.2 - 2026-12-16

### Added
- Replace a single photo in the same frame without rearranging the collage. Desktop Undo and Redo restore the original or replacement.
- Enlarge and pan the finished preview from Save on a phone without changing the saved image.
- Show each layout candidate with the current crop, zoom, fit and canvas finish.

### Changed
- Move the version out of the header. Help now includes the version, MIT license text and UTC build time. Desktop keeps the release marker and repository link in the footer.
- Shorten the Japanese and English introduction and match Help to the available controls, including the second file picker on phones. Refresh all four screenshots.

### Fixed
- Keep Layout, Finish and Save available on wide touchscreens in landscape, and keep tall previews and the Save action reachable in short desktop windows.
- Keep keyboard focus on the visible picker controls and prevent the page from scrolling behind a dialog.

## 1.1.1 - 2026-11-22

### Fixed
- Align release metadata with a new patch version after the merged v1.1.0 release automation detected a conflicting tag. No application behavior changes.
- Keep the standalone HTML version badge, embedded build metadata, and release tag consistent.

## 1.1.0 - 2026-11-19

### Added
- Rotate each photo by 90° clockwise from its card, carrying the orientation into layout scoring, preview, crop interactions, and the full-resolution export. Reset photo adjustment also restores the original orientation.
- Sort all photos by natural filename order, ascending or descending, while preserving manual reorder, desktop Undo / Redo, and mobile photo controls.
- Extend Chromium release smoke to check rotation pixels in PNG export, sort ordering and history, and smartphone controls.
- Reorder photo cards with live movement of neighboring cards on desktop and touch devices, preserving Undo / Redo.
- Ask for confirmation before removing a photo, with Undo still available after deletion.
- Publish an annotated version tag and GitHub Release with standalone assets only after a successful main GitHub Pages deployment job, skipping duplicate releases and skipped deployments.

### Changed
- Place the live photo list, layout choices, per-photo adjustments, canvas controls, and export settings in one left-hand editor rail on wide screens, with a sticky preview on the right. On mobile, retain the four original workflow pages without losing editing state when the window is resized.
- Put the export settings directly below the preview on desktop, keeping the dedicated Save page on smartphones.
- Remove the duplicate Add Photos button from the photo list. The main picker is labeled “Choose photos” before import and “Add photos” afterward, with equivalent Japanese wording.
- Place Undo, Redo, and Reset beside the desktop preview. Keep smartphones to the four Photos / Layout / Finish / Save tabs, without history controls or a deletion Undo toast.
- Make the global app header scroll normally instead of sticking to the viewport.
- Make the active mobile Save tab a clear **Save image** action; users can export at any scroll position while preserving the four-page workflow.
- Simplify layout selection, aspect-ratio choices with shape previews, canvas sliders, and export settings by removing nested panel borders.
- Keep the desktop-style centered mobile photo drop area, placing the quiet "Choose from files" link below the main photo picker. Preserve drag/drop support.
- Remove the verbose import cancellation paragraph from Help, retaining the actual cancel operation and other safety notes.
- Keep the import/drop area compact after photos are added without disabling further imports or drops.
- Use two photo columns on narrow mobile widths and larger touch controls, including the photo rotation action.
- Hide the hero heading and local-processing badge in the mobile workflow only, and remove the redundant session note near the importer.

### Fixed
- Lock collage edits and export settings while encoding, and restore controls after completion or failure.
- Clear outdated export details when the collage or output settings change.
- Use successful photo decodes to fill the remaining slots; report decode failures and skipped overflow together.
- Retranslate visible import/error status after switching Japanese / English.
- Add import, export-lock and localization regression coverage.

- Hide the informational footer on smartphones while preserving functional navigation and desktop visibility.


## 1.0.1 - 2026-10-08

### Added
- Reset only the selected photo’s crop, zoom, and Fill / Fit mode, with one-step Undo / Redo. Photo identity, order, and featured status are preserved.

### Changed
- Give the EN / JA button localized destination labels and tooltips; keep the header version aligned with app configuration.

### Fixed
- Normalize stacked image extensions consistently before saving, and protect reserved filename stems followed by extra extensions.
- Keep reset availability synchronized with crop, zoom, selection, and export.

### Previously unreleased import fixes

### Fixed
- Cancel photo imports without losing the existing collage or its Undo/Redo history.
- Prevent superseded decode failures from replacing current progress or continuing stale work.
- Release staged thumbnail URLs on cancellation and replacement; retain history-owned resources.
- Show failed filenames even when every selected photo fails, including on the mobile Photos page.
- Keep previous export details on failed/cancelled attempts and clear them only after a successful photo addition.
- Add deterministic import lifecycle regressions to the stable release check.

## 1.0.0 - 2026-10-02

### Released

- Promoted the v0.9.0 release candidate to the first stable Photo Collage release.
- Finalized the 2–20 photo collage workflow, photo-aware layout suggestions, editing, finish controls, and JPEG / PNG / WebP export.
- Finalized desktop and smartphone workflows, Undo / Redo, local-only processing, and standalone / self-extract distribution.
- Reworked README / README.ja to the finished-app structure used by PDF Organizer.
- Added final release regression coverage and formal v1.0.0 screenshot / release checks.

## 0.9.0 - 2026-10-02

### Added

- Release-candidate regression script covering layout generation, extreme aspect ratios, MIME fallback, export pixel limits, reorder logic, 50-step history, translation parity, CSP, and template contracts.
- CI execution of the app-specific release-candidate regression.
- Filename-level separation for photos that fail to decode while successful photos remain available.

### Changed

- Feature set frozen for the v1.0.0 release-candidate phase.
- README / README.ja reorganized into the finished-app documentation shape.
- SECURITY.md and THIRD_PARTY_NOTICES.md rewritten for Photo Collage instead of the starter template.
- Removed the stale starter-template screenshot from README while the final JA / EN desktop / smartphone screenshots are staged for the v1.0.0 pass.

## 0.8.1 - 2026-10-02

### Changed

- Changed the privacy badge to `完全ローカル処理 / Fully local processing`.
- Changed the default canvas ratio from 1:1 to 4:3.
- Made More layouts immediately apply the first layout from the next candidate page.
- Added a page indicator to the More layouts button.
- Added a touch / pen drag handle for photo reordering while keeping desktop Drag & Drop and arrow controls.
- Aligned the app header with the current htmlapps-template header UI.
- Fixed the broken photo action-row CSS that caused controls to stack vertically and cards to grow with large blank areas.
- Kept photo cards content-height sized instead of stretching to the tallest card in the grid row.
- Simplified desktop dragging to use the photo thumbnail as the drag ghost and show the grip only on coarse-pointer devices.

## 0.8.0 - 2026-10-01

### Added

- Orientation-aware image decoding through `createImageBitmap(..., { imageOrientation: "from-image" })` when available.
- HTMLImageElement decode fallback for compatible browsers that cannot use the ImageBitmap path.
- Explicit ImageBitmap disposal after thumbnail creation and after each high-resolution export draw.
- History-aware thumbnail Object URL cleanup.
- Preview decoded-image cache cleanup when photos leave the current collage.
- Input and export recovery messages for device image-processing memory pressure.
- JPEG / PNG / WebP extension fallback when File.type is empty or `application/octet-stream`.
- Extreme portrait / panorama regression coverage.

### Changed

- Source images are released immediately after thumbnail drawing instead of waiting for thumbnail encoding.
- Export Canvas is reduced after encoding before download setup where possible.
- Hidden main / mobile preview canvases are reduced to 1×1 to release backing buffers.
- Input and export loops yield to the UI between photos.
- Thumbnail and export Canvas rendering request high-quality image smoothing.
- Transparent input images are flattened to white only for JPEG preview thumbnails.

## 0.7.0 - 2026-10-01

### Added

- Bounded 50-step Undo / Redo history.
- Undo / Redo toolbar controls with keyboard shortcut metadata.
- Ctrl / Cmd + Z, Ctrl / Cmd + Shift + Z, and Ctrl / Cmd + Y shortcuts.
- History grouping so continuous crop and range drags consume one history step.
- Undoable photo add, remove, reorder, layout selection, photo adjustment, canvas finish, and export setting changes.
- Confirmation dialog for Start over / Reset.
- Reset itself as an undoable history step.
- Keyboard photo positioning from the focused preview Canvas, with Shift for a larger step.
- Accessible preview Canvas label and Reset dialog labeling.
- Focus recovery after photo deletion and Reset dialog close.
- Session thumbnail URL tracking with pagehide cleanup.

### Changed

- Delete Toast Undo now uses the shared history engine and guards against stale Undo actions.
- Global history shortcuts no longer override browser text-input Undo behavior.
- Undo / Redo / Reset controls reflect current history and export state.

## 0.6.0 - 2026-10-01

### Added

- Dedicated smartphone page workflow: Photos / Layout / Finish / Save.
- Fixed bottom navigation based on the current template mobile-bottom-bar component pattern.
- Safe-area-aware bottom bar and body spacing.
- Disabled Layout / Finish / Save tabs until two photos are available.
- Automatic fallback to Photos when the collage drops below two photos.
- Compact output preview on Finish and Save pages without re-decoding photos.
- Coarse-pointer landscape smartphone detection in addition to <=600px portrait widths.
- Mobile help copy describing the four-page workflow.

### Changed

- Mobile Toast positioning now clears the fixed bottom navigation.
- Empty mobile state avoids showing a redundant empty card under the photo input.
- Mobile preview heights are constrained so controls remain reachable.

## 0.5.0 - 2026-10-01

### Added

- High-resolution JPEG, PNG, and WebP export rendered from original source photos.
- JPEG / WebP quality controls from 10–100.
- Long-side resolution presets for 1080, 2160, and 4096px plus custom output.
- Exact 8192px maximum-edge and 32MP maximum-pixel safety enforcement after integer rounding.
- PNG-only transparent background export.
- Editable output filenames with invalid-character, reserved-name, and duplicate-extension sanitization.
- Sequential original-photo decoding during export to avoid keeping all source images decoded at once.
- Export progress, encoding state, output dimensions, format, and file-size result.
- WebP Canvas encode feature detection.
- Blob URL and temporary Canvas cleanup after export.

## 0.4.0 - 2026-10-01

### Added

- Canvas ratio presets for 1:1, 4:5, 9:16, 16:9, 3:2, and 4:3.
- Custom canvas ratio input from 1:10 through 10:1.
- Ratio-aware automatic layout scoring based on actual canvas cell aspect ratios.
- Adjustable photo spacing and outer margin.
- Background color picker and validated hex color input.
- Transparent Canvas background preview for future PNG export.
- Per-photo rounded corners using a browser-independent Canvas path.
- Checkerboard preview behind transparent Canvas regions.
- Finish controls that scale consistently with the Canvas short side.

## 0.3.0 - 2026-10-01

### Added

- Photo selection from both the thumbnail list and Canvas preview.
- Desktop Drag & Drop reordering plus move-earlier / move-later controls for touch and keyboard use.
- Per-photo crop position adjustment by dragging directly on the Canvas preview.
- Per-photo 1×–3× zoom.
- Fill frame / Show all display modes.
- Single featured-photo mode with layout generation and scoring that prefer a larger cell.
- Undo after photo removal using the template AppToast pattern.
- Thumbnail-backed preview rendering to avoid decoding original files during every edit.

## 0.2.0 - 2026-10-01

### Added

- Deterministic automatic layout generation for 2–20 photos.
- Row- and column-based candidate layouts derived from actual photo aspect ratios.
- Candidate scoring based on estimated crop loss, extreme cell shapes, and area balance.
- Similar-layout deduplication and row / column diversity.
- Up to six visible layout suggestions with a “More layouts” / 「別の配置を見る」 control.
- Photo-backed candidate thumbnails and selectable main Canvas preview.
- Automatic candidate regeneration after photo addition or removal.

## 0.1.0 - 2026-10-01

### Added

- Initial Photo Collage application foundation based on the current `htmlapps-template` contract.
- JPEG, PNG, and WebP multi-file input.
- Drag & Drop input and incremental photo addition.
- 2–20 photo workflow with explicit overflow feedback.
- Per-photo thumbnails, filename, pixel dimensions, and remove action.
- Partial-failure handling so invalid images do not discard valid photos.
- Browser-memory-only photo handling with no runtime network access.
- Temporary equal-grid Canvas preview foundation for 2 or more photos.
- Japanese / English UI and application-specific help.
- Responsive desktop and smartphone layout.
