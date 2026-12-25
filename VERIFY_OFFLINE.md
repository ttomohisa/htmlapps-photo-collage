# Photo Collage: offline verification

Open `photo-collage.html` directly in your browser. A local server is not needed. After a build, repeat the checks with both `dist/index.html` (the same readable file) and `dist/index.self-extract.html`. Use synthetic or disposable photos; edits disappear when you reload.

1. Disconnect the network. Clear the browser's Network and Console panels and reload the local file. For GitHub Pages, load the HTML while online first, then disconnect without reloading.
2. Switch between Japanese and English. The header should show a language switch and a question mark, not the version. Open Help by keyboard and expand **About this app**. Check the version against `app.config.json`, the license text against `LICENSE` and the UTC time against the generated build manifest. At 320 × 568 and in landscape, scroll to the last line without moving the page behind the dialog. Try Escape, the close button and a click outside.
3. On desktop, use the picker and drop photos. On a phone, try **Choose photos** and **Choose from files**. Check that the bottom bar remains available, but the informational footer and the desktop drop prompt are absent. The optional desktop GitHub link opens an external site; no app feature needs it.
4. Add a damaged file with two or more valid JPEG, PNG or WebP files. The damaged file should be named and the valid photos should appear. Start another batch, cancel it and check that the previous photos and edits are intact.
5. Reorder, rotate, try another layout, zoom a photo and move it in the preview. Compare the small layout images with the main preview. Change spacing, corner radius and background; these should appear in the candidates too. Check **Show all**. Test Undo and Redo on desktop. Choose a portrait ratio and confirm the whole preview fits. In a short desktop window, scroll until you can use **Save image**. In touch landscape (e.g. 1024 × 390), verify the Layout, Finish and Save controls are present on their own tabs.
6. Replace the middle photo with one of a different aspect ratio, using the card’s **Replace photo** button. Check the same frame and order, and that other photos do not move. Try a damaged file and cancel a replacement. Use Undo/Redo on desktop to confirm the original or replacement reappears.
7. On a narrow phone, choose 9:16 and open **Enlarge preview** on Save. Use the zoom buttons and scroll (or arrow keys), fit it again, and close with Escape or the close button. Check focus returns to **Enlarge preview** and save settings are unchanged.
8. Set 4:3 and a 1080 px long edge. Change the filename, then save JPEG, PNG and, when the browser supports encoding it, WebP. On a phone tap **Save**, then **Save image**. Reopen each file: verify the filename, format, dimensions (1080 × 810), crop, order and rotation. Only PNG can have a transparent background.
9. Check for zero app-initiated HTTP(S) requests during editing and export, and no unexpected console errors. Reload after saving. No photos or edits should return.

## Automated checks

Run the build and release checks in [README.md](README.md#development-and-build-layout). With Playwright and its Chromium browser available to Node, also run:

```sh
node --test tests/mobile-footer.test.cjs
node scripts/mobile-footer.browser.cjs
node scripts/photo-collage-browser-smoke.cjs  # includes editor feature checks
```

The browser scripts use synthetic images and write screenshots under `test-results/`. Browser emulation does not verify the phone's native photo picker, share sheet, or memory limits.
