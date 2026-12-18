# Standalone pose viewer
This directory is an independent 3D viewer, distributed as source under GPL-3.0-only (LICENSE). Serve via HTTP, e.g. index.html?c.
- Articulated geometry and rig from Pavel Boytchev, [mannequin-js 5.2.3](https://www.npmjs.com/package/mannequin-js/v/5.2.3), GPLv3. The original stage was replaced with a standalone scene in model/scene.js. Unused editor and entry points omitted.
- Three.js r170 with addon modules, MIT (THREE-LICENSE). https://threejs.org/
- Onda pose.js defines the poses, controls and materials. WebP images are fallback renders. Illustrative poses only, not validated clinical instruction.
To regenerate renderer.js run sh build.sh with esbuild 0.25.0 available.
