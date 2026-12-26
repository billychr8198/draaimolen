# Draaimolen

A study game built on the Carousel System (Fix, Recent, Rotating, New), played on the 342 gemeenten of the Netherlands.

## Put it on GitHub Pages
1. Create a repository and upload `index.html`, `game.js`, `art.js`, `viewer.js`, `geo.js` and this file to its root.
2. Open Settings, then Pages. Choose "Deploy from a branch", `main`, `/ (root)`, and save.

There is no build step and no server. You can also open `index.html` directly from your computer.

## Files
- `index.html`: page and styles
- `game.js`: rules, saving and screens
- `art.js`: windmill, postcards, companies and photo loading
- `viewer.js`: full-screen photo viewer with zoom
- `geo.js`: municipal borders (CBS and Kadaster, 2024 edition, via cartomap)

## Good to know
- Progress is saved in the browser. To move it, open Logbook, then Save and settings, and copy the save code.
- Photos load live from Wikimedia Commons, with a credit link on each card. Click a photo to open it full screen, then zoom with the buttons, mouse wheel, pinch, double tap or the + and - keys. A drawn postcard appears when there is no photo or no connection.
- Companies are ordered by market value in October 2026. To change the list, edit `CO` in `art.js`.
