# Water Balloon Fight (3D) — Art Direction (`ART.md`)

- **Palette:** Sunlit 3D outdoor courtyard splash arena — stone cover walls, pine trees, vibrant cobalt vs. magenta 4v4 teams, glowing cyan/pink splash particles.
- **Lighting & Post:** Poly Haven `sky_day.jpg` IBL + `PCFSoftShadowMap` directional sun + 4-pass `EffectComposer` (`RenderPass` → `UnrealBloomPass` → `VignetteGradeShader` → `OutputPass`).
- **Characters:** 8 skinned animated 3D players (4v4 teams) from Quaternius UAL (`character.gltf`) with `Idle_Loop`, `Sprint_Loop`, `Spell_Simple_Shoot` (throw), `Hit_Chest` (soaked stagger).
- **CC0 Packs Used:** `vendor/quaternius-ual/`, `vendor/kenney-mini-arena/`, `vendor/kenney-nature/`, `vendor/kenney-particles/`, `vendor/polyhaven/`, `textures/grass_*`.
