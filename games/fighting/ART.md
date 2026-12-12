# Fighting (2.5D) — Art Direction (`ART.md`)

- **Palette:** Sunlit rooftop colosseum diorama — warm sandstone columns, cobalt & crimson team banners, bright sky dome, high-contrast cartoon fighters.
- **Lighting & Post:** Poly Haven `sky_sunset.jpg` IBL + `PCFSoftShadowMap` directional sun + 4-pass `EffectComposer` (`RenderPass` → `UnrealBloomPass` → `VignetteGradeShader` → `OutputPass`).
- **Characters:** 4 skinned animated 3D characters from Quaternius UAL (`character.gltf`) with cross-faded `Idle_Loop`, `Sprint_Loop`, `Jump_Start`, `Punch_Jab`, `Punch_Cross`, `Hit_Chest`, `Roll`, `Dance_Loop` + distinct proportions & costumes.
- **CC0 Packs Used:** `vendor/quaternius-ual/`, `vendor/kenney-mini-arena/` (15 unique 3D stage GLBs), `vendor/kenney-particles/`, `vendor/polyhaven/`.
