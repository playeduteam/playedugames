# Racing — Art Direction (`ART.md`)

- **Palette:** Grand Prix daylight, coastal sunset, and floodlit night circuits with metallic supercar clearcoat finishes, charcoal weathered asphalt, and FIA crimson/white curbs.
- **Lighting & Post:** Poly Haven equirectangular skyboxes (`sky_day.jpg`, `sky_sunset.jpg`, `sky_night.jpg`) with `PMREMGenerator` IBL reflections on supercar paint + `PCFSoftShadowMap` directional sun + 4-pass `EffectComposer` (`RenderPass` → `UnrealBloomPass` for emissive LED headlights/taillights → `VignetteGradeShader` → `OutputPass`).
- **Vehicles:** 9 original sculpted lofted supercar/hypercar GLBs in 3 classes (`Street GT`, `Track Aero`, `Hyper Prototype`) in `assets/vendor/playedu-supercars/`, all passing `h/L <= 0.30`, `w/L >= 0.40`, `wheelD/h >= 0.55`.
- **CC0 Packs Used:** `vendor/playedu-supercars/`, `vendor/kenney-racing/` (grandstands, pit garages, overhead gantries, barriers, flags, billboards, pylons), `vendor/kenney-particles/`, `vendor/polyhaven/`, `textures/asphalt_*`, `textures/grass_*`.
