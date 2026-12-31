# Color Sprout

A local-first coloring book for kids with 3,000 canvases. No login, tracking, or backend is required. Draw with Apple Pencil or touch; artwork is stored on your device.

## Hosting

The app is ready for GitHub Pages. In Settings → Pages choose GitHub Actions as the source. The Deploy Color Sprout workflow publishes the static app automatically on pushes to main. It can also be run manually.

## Offline installation

Open the published site in Safari, tap Share, then Add to Home Screen. After the first successful load the service worker caches the entire app. The app checks for updates and activates them when safe; artwork is kept separately from the offline app cache.

## Moving existing artwork

In the previous app, open My art → Artwork backup → Export all artwork and save the JSON file to Files. At the new hostname, use My art → Artwork backup → Import a backup. Existing drawings remain intact; duplicates are skipped. No artwork is uploaded to GitHub.

When shipping a release, bump the service worker cache version so the client retrieves the new app files.

Existing personal pictures and their artwork remain available, including through backups. New photo-to-outline conversion has been retired.

## Outline quality

New coloring copies use refined closed contours and more generous spacing. Existing saved work keeps its original outline revision. Fill and Stay in lines share a precomputed region map. Small-gap containment repairs narrow breaks without changing the outline artwork; every light pixel has a paint owner, tiny enclosed regions remain selectable, near-edge taps are assisted, and color extends beneath the antialiased ink to avoid white rims. Long or deliberate open lines are not automatically closed. Solid printed ink stays fixed. The deployment tests audit every illustrated PNG for selectable coloring regions and unreachable light pixels.

## Original illustrations

The default Current art collection contains 1,000 independently composed, image-generated coloring illustrations. The themed categories, Start coloring, and Surprise me use these illustrations. All 2,000 original canvases are retained under Classic art, with a separate Free draw shortcut. Favorites, Recent, My art, and any existing personal pictures remain accessible across collections. All art is bundled locally and available offline.

## Apple Pencil text entry

On iPad, text fields are read-only until deliberately activated by a finger, mouse, or keyboard. Pencil taps do not activate text fields; the coloring canvas and Pencil tools are unchanged. To disable iPadOS Scribble completely, go to Settings → Apple Pencil → Scribble and turn it off.
