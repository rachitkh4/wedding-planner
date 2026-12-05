# Invitation images

Images for the printed-card invitation at `/invitation`.

- **Pre-wedding photos**: put them in `prewedding/` (portrait, about 3:4, JPG or
  WebP, under ~500 KB each), then list the file names in `preWeddingPhotos` in
  `lib/invitation-content.ts`. The section stays hidden while the list is empty.
- **Ganesh artwork** (optional): put e.g. `ganesh.png` (transparent background,
  square) here and set `ganesh.image` to `"ganesh.png"`. Without it the card
  shows a gold Om in a lotus ring.
