# Code Harvest

A browser game where you write simple Python-like code to control a farming robot.
Harvest crops, unlock new commands in the unlock tree, and grow your farm.

## Play

Open `index.html` in any modern browser, or visit the GitHub Pages site for this repository.
Everything runs in the browser. Progress is saved in the browser, and you can export a save file to continue on another device.

## Crops

Spinach, Rice, Chili, Melon, Pumpkin, Sunflower and Lavender, plus:

- **Carrot:** grows underground and keeps growing after it is ripe, but may crack. Use `measure()` to pick the moment to pull it.
- **Cactus:** each one has a size from 0 to 9. Use `swap(direction)` to sort them so sizes rise toward East and North, then one harvest takes the whole field for n × n.
- **Corn:** grows very slowly on tilled soil but gives 6 Corn per plant.

## Helper robots and weather

- `spawn_robot(function)` starts a helper robot that runs a function you wrote with `def`, at the same time as the main robot. `max_robots()` tells how many robots can work at once.
- After buying Weather, the farm gets Sunny, Cloudy and Rain. Rain waters every plot, Sunny grows crops faster but dries the soil twice as fast. `get_weather()` tells you which it is.

## Mazes, pests and badges

- `grow_maze()` (20 Corn) turns the farm into a hedge maze with a treasure in the middle. `can_move(direction)` tells you whether a wall blocks the way. Stand on the treasure (`get_crop() == Treasure`) and `harvest()` to get Gold. Vines wither after 3 minutes.
- On farms of 16 plots or more, pests sometimes land on crops. `get_crop()` returns `Pest`, and `harvest()` catches the pest while the crop stays.
- The Badges tab lists 19 achievements, such as harvesting 16 sorted cacti at once or collecting 100 items in one run with 10 lines of code or fewer.

## Market

`trade(item, amount, want)` sells items at the market for another item, and `price(item)` shows the current price. The market keeps 20%, and selling a lot of one item lowers its price for a while.

## Workshop

`craft(recipe)` turns ingredients into useful items:

- `Fertilizer` (10 Spinach + 2 Grain): `fertilize()` uses it to ripen a crop at once.
- `Fuel` (3 Pumpkin + 2 Power): fuel for helper robots.
- `Treasure_Map` (20 Cactus + 5 Gold): the next maze gives 3 times the Gold.
- `Fine_Seed` (2 Carrot + 1 Honey): used for late-game upgrades.

## Fuel and late game

- Helper robots use fuel for their actions: Fuel first (1 lasts 100 actions), then Power (20), then Pumpkin (10). Without any, they work at half speed. The main robot is always free.
- After the Golden Robot, Gold buys new hats (`Crown`, `Wizard_Hat`, `Pirate_Hat`) and farm decorations (a scarecrow, a fence and a windmill).
- Bumper harvest is a 30-level upgrade paid with Fine_Seed, Pumpkin and Power. Each level adds 5% to every harvest, and the price rises with each level.

## Files

- `index.html`: the whole game in one file.
- `src/models.js`: the voxel models (robot, hats, every crop at each growth stage, scenery). The same code is built into `index.html`, so the site needs no extra files.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.
