# Racing — Camera System Specification (`camera.json`)

Default camera parameters live in `camera.json`. Append `?camdebug` to the Racing URL to open the live tuning sliders, copy exported JSON, reset to defaults, or save overrides to `localStorage`.

## Camera Modes (`C` to cycle, `X` hold for look-behind)
- **Chase (default):** Low-slung Forza Horizon-style chase camera. At rest (`0 km/h`), sits `5.5 m` behind the car (scaled slightly by car length) and `1.5 m` above ground, looking at a point `1.2 m` above the car and `3.0 m` ahead (~5 deg downward pitch). Car height occupies `16–22%` of vertical frame height.
- **Far Chase:** Wider situational awareness at `8.5 m` back, `2.4 m` high, `54 deg` base FOV.
- **Bumper:** Ground-level forward view at `0.55 m` high, front of the nose (`+2.35 m`), `+6 deg` FOV offset.
- **Hood:** Mounted at `1.15 m` above the cowl (`+0.45 m` forward), keeping the front hood and racing stripe visible.

## Chase Camera Parameters
| Parameter | Default | Description |
|---|---:|---|
| `distance` | `5.5` m | Base distance behind car center (scaled by `carLength / 4.75`) |
| `topSpeedPullback` | `0.8` m | Additional pull-back reached smoothly at 250 km/h |
| `boostPullback` | `0.6` m | Extra pull-back during Nitro / correct-gantry boost |
| `height` | `1.5` m | Camera height above track surface |
| `lookAtHeight` | `1.2` m | Look-at target elevation above track surface |
| `lookAtAhead` | `3.0` m | Forward look-at lead ahead of the car |
| `baseFov` | `52` deg | Vertical FOV at standstill |
| `topSpeedFov` | `64` deg | Vertical FOV at 250 km/h |
| `boostFovKick` | `6` deg | Additional FOV kick during boost, eased smoothly back |
| `posSpringStiffness` | `16.0` | Critically damped position-follow stiffness (frame-rate independent) |
| `yawSpringStiffness` | `5.2` | Slower critically damped heading-follow stiffness so corners/drifts expose the car's side quarter |
| `lookAheadLateral` | `1.2` m | Lateral shift of look-at target at full steering lock |
| `bumpDipMax` | `0.065` m | Brief 5–8 cm camera dip on curbs, bumps, and collisions |
| `speedShakeDeg` | `0.03` deg | Subtle rotational micro-shake scaled by speed and surface (softened automatically when `prefers-reduced-motion: reduce` is active) |
| `collisionRadius` | `0.45` m | Spherecast pull-in clearance against walls, gantries, and overhead light arches |
