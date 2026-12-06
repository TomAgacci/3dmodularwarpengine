# Modular Warp 3D - Editable JavaScript Structure

The code is intentionally split so gameplay can be edited without digging through one large HTML file.

## Edit these first
- `js/config.js` - speeds, sensitivity, steering, FOV, camera height
- `js/modes/explore.js` - first-person dynamic-rail movement
- `js/modes/race.js` - block/brick racing movement
- `js/engine/world.js` - geometry, dinosaurs, obstacles, course

## Engine files
- `js/engine/renderer.js` - WebGL rendering
- `js/engine/input.js` - keyboard/mouse pointer lock
- `js/engine/math.js` - matrices/math

## Start
`python3 -m http.server 8080`

Open `http://localhost:8080`.

## Included known-good demo

- `demo/working-dinosaur-explore.html` - standalone working first-person dinosaur demo with the mouse-turning dynamic rail behavior.
- `demo/README.md` - demo controls and purpose.

The standalone demo is kept separate from the modular engine so you always have a working behavioral reference while editing `js/modes/explore.js`.
