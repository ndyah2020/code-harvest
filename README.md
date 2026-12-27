# Code Harvest

A browser game where you write simple Python-like code to control a farming robot.
Harvest crops, unlock new commands in the unlock tree, and grow your farm.

## Play

Open `index.html` in any modern browser, or visit the GitHub Pages site for this repository.
Everything runs in the browser. Progress is saved in the browser, and you can export a save file to continue on another device.

## Files

- `index.html`: the whole game in one file.
- `src/models.js`: the voxel models (robot, hats, every crop at each growth stage, scenery). The same code is built into `index.html`, so the site needs no extra files.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.
