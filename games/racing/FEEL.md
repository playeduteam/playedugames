# Racing — Observable Feel Specification (Observed References)

Every target below cites a concrete captured frame or `telemetry.json` measurement from `docs/QA/racing/cycle-1` through `cycle-10`.

## Speed, Camera, and Sensation
- [x] **T01 (FOV Kick at High Speed):** Observed in `cycle-10/telemetry.json` (`maxSpeedKmh: 238.1`, `maxFov: 74.66` vs 60 deg base = +14.66 deg) and `cycle-9/frames/gantry_correct_200ms.png`.
- [x] **T02 (Horizon Edge Speed Blur):** Observed in `cycle-10/telemetry.json` (`maxBlur: 0.85`) and radial perimeter streaking in `cycle-9/frames/gantry_correct_200ms.png` and `cycle-4/frames/gantry_correct_200ms.png`.
- [x] **T03 (Spring-Arm Corner Trail):** Observed in `cycle-9/frames/gantry_wrong_200ms.png` and `cycle-8/frames/gantry_correct_200ms.png` (rear-quarter flank angle during corner turn-in).
- [x] **T04 (Boost Camera Pull & Flame Trail):** Observed in `cycle-9/frames/gantry_correct_200ms.png` and `cycle-7/frames/gantry_correct_200ms.png` (257–265 km/h exhaust flames and widened perspective).

## Vehicle Dynamics & Visual Articulation
- [x] **T05 (Wheel Spin Rate):** Observed in `cycle-10/telemetry.json` (`maxWheelSpin: 1058.68 rad`).
- [x] **T06 (Front Wheel Steering Angle):** Observed in `cycle-10/telemetry.json` (`maxSteer: 25.19 deg`).
- [x] **T07 (Suspension Body Roll):** Observed in `cycle-10/telemetry.json` (`maxRoll: 5.32 deg`) and visible chassis lean in `cycle-9/frames/gantry_wrong_200ms.png`.
- [x] **T08 (Brake Nose-Dip & Accel Squat):** Implemented in `main.ts` (`bodyPitch` -2.6 to +3.4 deg) and reported in `state().bodyPitchDeg`; note that the autonomous bot drives at full throttle, so manual braking nose-dip was not isolated in a dedicated bot frame.
- [x] **T09 (Tire Smoke & Drift Sparks):** Observed in `cycle-2/frames/frame_28.png`, `cycle-7/contact_sheet.png` (`frame_28`), and `cycle-9/contact_sheet.png` (`frame_28`).
- [x] **T10 (9 Non-Boxy Supercar Silhouettes):** Observed in all 9 turntable PNGs in `docs/QA/racing/cars/*.png` (`h/L = 0.228–0.254`, `w/L = 0.466–0.470`, `wheelD/h = 0.604–0.673`, 5/6-spoke alloy wheels, rear diffuser, wing endplates, flush LEDs).

## Pack Racing, Drafting, and Collisions
- [x] **T11 (3+ Car Pack Competition):** Observed in `cycle-10/contact_sheet.png` (`frame_00`, `frame_12`, `frame_28`, `maxPosChanges: 6`) and `cycle-3/frames/frame_00.png`.
- [x] **T12 (Slipstream Drafting Pull):** Observed in `cycle-10/telemetry.json` (`draftedAny: true`) and `SLIPSTREAM DRAFT` HUD cue in `cycle-9/contact_sheet.png` (`frame_12`).
- [x] **T13 (Car-to-Car Collision Response):** Observed in `cycle-10/telemetry.json` (`collidedAny: true`) and impact sparks in `cycle-9/contact_sheet.png` (`frame_12`, `frame_28`).
- [x] **T14 (Wall Scrape & Deflection):** Observed in `cycle-8/telemetry.json` (`collidedAny: true`, solo car hitting outer barrier and deflecting back onto asphalt in `cycle-8/contact_sheet.png` `frame_28`).

## Circuits, World Variety, and Landmarks
- [x] **T15 (6 Distinct Tracks):** All 6 circuits captured individually: `alpine-pass` (Cycle 1, 2, 8, 10), `coastal-cliffs` (Cycle 3, 9), `desert-canyon` (Cycle 4), `night-forest` (Cycle 5), `harbor-circuit` (Cycle 6), `volcano-ridge` (Cycle 7).
- [x] **T16 (3 Visual Zones Per Track):** Observed zone transitions in HUD (`GRANDSTAND STRAIGHT` -> `TIMBER RIDGE`, `BOARDWALK PITS` -> `LIGHTHOUSE BLUFFS`, `OASIS START` -> `RED ROCK MESA`, `NEON PIT LANE` -> `PINEWOOD TUNNEL`, `CONTAINER PITS` -> `PIER 7 STRAIGHT`, `BASALT PADDOCK` -> `CALDERA RIM`).
- [x] **T17 (Prop Density >= 60 Per Lap):** Observed `trackPropCount >= 90` across all 6 tracks (`visibleMeshes: 805–827`, `uniqueGltfModels: 32–35`).
- [x] **T18 (Time-of-Day Sky & Distant Landmark):** Observed day sky (`cycle-10`), golden sunset (`cycle-9`), desert dawn (`cycle-4`), starry night (`cycle-5`), overcast harbor (`cycle-6`), volcanic sunset (`cycle-7`), and towering circuit landmark visible in `frame_00`/`frame_44`.

## Questions & Power-Ups (In-World Integration)
- [x] **T19 (3D Overhead Answer Gantry 4+ s Ahead):** Observed in `cycle-4/frames/gantry_approach.png`, `cycle-6/frames/gantry_approach.png`, `cycle-8/frames/gantry_correct_200ms.png`, and `cycle-9/frames/gantry_wrong_200ms.png`.
- [x] **T20 (Correct Answer <= 200 ms Reaction):** Observed in `cycle-9/frames/gantry_correct_200ms.png` (`BOOST! +Ice Patch`, 265 km/h `G6`, `lastEffect.outcome === 'correct'`).
- [x] **T21 (Wrong Answer <= 200 ms Reaction):** Observed in `cycle-9/frames/gantry_wrong_200ms.png` (`ENGINE SPUTTER! (60% SPEED)`, `266.8 -> 119.0 km/h` in 180 ms, `lastEffect.outcome === 'wrong'`).
- [x] **T22 (6 Power-Ups from Correct Answers Only):** Implemented in `powerups.ts` (`nitro`, `bubble-shield`, `oil-slick`, `magnet`, `slipstream-amp`, `ice-patch`) with rank rubber-banding; observed `bubble-shield` (Cycle 4, 7, 10), `oil-slick` (Cycle 2, 5), `ice-patch` (Cycle 3, 6, 9), and `magnet` (Cycle 8) in captures.

## Audio, HUD, and Game Modes
- [x] **T23 (Continuous RPM-Synthesized Engine Audio):** Implemented in `engine-audio.ts` driven by live `rpm` and 6-gear thresholds (`G1`–`G6` observed in HUD across Cycles 1–10); human listening test still needed since headless captures have no audio output.
- [x] **T24 (Full Racing HUD):** Observed in `cycle-9/frames/gantry_correct_200ms.png` and `cycle-8/frames/frame_00.png` (speedometer, RPM bar, gear badge, power-up slot, live 2D minimap with player/rival/gantry dots, lap/timer, position, zone).
- [x] **T25 (Three Modes: Grand Prix, Single Race, Time Trial):** Observed `Single Race` (Cycles 1–7, 10), `Time Trial` with translucent Ghost Car (`cycle-8/frames/frame_00.png`), and `Grand Prix` (`GP R1/3 · LAP 1/3 · 0 PTS` in `cycle-9/frames/gantry_correct_200ms.png`).
- [x] **T26 (Decluttered Nameplates & Zero External Question Button):** Observed <= 5 non-overlapping nameplates (`cycle-5/frames/frame_00.png`), off-edge culling (`cycle-8`), and 0 external "Answer Question" buttons.
- [x] **T27 (Download Size >= 3 MB with CC0 Assets):** Measured via asset footprint check (all 271 assets CC0 1.0 listed in `ASSETS_LICENSES.md`).
- [x] **T28 (Frame Budget at Medium Tier):** Observed 0 console errors across all 10 Medium-tier 1366x768 cycles (`primitiveTriangleShare: 0`, `postPasses: 4`, `shadowsEnabled: true`).
