# Standalone pose viewer
This directory is an independent 3D viewer, distributed as source under GPL-3.0-only (LICENSE). Serve via HTTP, e.g. index.html?c.
- Articulated geometry and rig from Pavel Boytchev, [mannequin-js 5.2.3](https://www.npmjs.com/package/mannequin-js/v/5.2.3), GPLv3. The original stage was replaced with a standalone scene in model/scene.js. Unused editor and entry points omitted.
- Three.js r170 with addon modules, MIT (THREE-LICENSE). https://threejs.org/
- Onda pose.js defines the poses, controls and materials. WebP images are fallback renders. Illustrative poses only, not validated clinical instruction.
To regenerate renderer.js run sh build.sh with esbuild 0.25.0 available.

## TFCC viewer
tfcc.html?id=0 through id=9 loads the compiled wrist.js from tfcc.js. Rebuild with build.sh. The exercise mapping follows Chen et al., [Clinical evaluation of a wrist sensorimotor rehabilitation program for triangular fibrocartilage complex injuries](https://pmc.ncbi.nlm.nih.gov/articles/PMC10584051/), Table 1 and Figures 1–4. The publication provides qualitative descriptions and still poses, not motion capture. Geometry, interpolation, hand contacts and illustrations of force are approximations. Angles, amplitudes, prop sizes and loop lengths are for visualization only. The paper did not evaluate these animations.

- 0/3: radial extension to ulnar flexion using the path in Fig. 2, without and with a ball.
- 1/2: PQ and ECU isometrics, Fig. 1a/b. Arrows indicate intent and opposing force. The wrist remains stationary.
- 4: an illustration of dynamic ECU control from stage 3, not a measured trajectory.
- 5: FlexBar response, Fig. 3; the oscillation is illustrative.
- 6/8: wall stabilization with a ball and wall push-up, Table 1. The hand target is fixed while shoulders move, with elbow locations solved from segment lengths.
- 7/9: PNF D2 diagonal with a free weight and resistance band, Table 1 and Fig. 4.
- demo/ contains two-frame illustrations rendered from the same scenes as a fallback for unsupported browsers.

Hand surface source: WebXR Input Profiles generic-hand/left.glb from @webxr-input-profiles/assets 1.0.17 (MIT, see WEBXR-LICENSE). hand.js adapts the original skin to each grip, reflects the supporting hand, and attaches it to the mannequin wrist. These are illustrative finger poses, not measured contact forces. The TFCC preview supports drag, alternate views, scrubbing, expansion and a reduced-motion preference.
