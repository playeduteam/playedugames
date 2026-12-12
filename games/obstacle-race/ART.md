# Obstacle Race — Art Direction (`ART.md`)

- **Palette:** Sunlit sky-island gauntlet — azure sky (`#7eb8ea`), emerald meadow turf, warm terracotta & sandstone arches, royal blue/magenta/gold/emerald answer gates.
- **Lighting & Post:** Poly Haven photographic equirectangular skybox (`sky_day.jpg`, `sky_sunset.jpg`, `sky_night.jpg`) driving `PMREMGenerator` IBL reflections + warm `DirectionalLight` with `PCFSoftShadowMap` (1024×1024) + hemisphere fill + 4-pass `EffectComposer` (`RenderPass` → `UnrealBloomPass` → `VignetteGradeShader` → `OutputPass`).
- **Camera:** Spring-arm third-person follow camera with speed-linked FOV kick, bump shake, and finish podium orbit.
- **CC0 Packs Used:**
  - `vendor/quaternius-ual/character.gltf` (Quaternius Universal Animation Library, CC0 1.0 — 24 skinned humanoid runners with cross-faded `Idle_Loop`, `Sprint_Loop`, `Jump_Start`, `Jump_Loop`, `Roll`, `Hit_Chest`, `Dance_Loop`).
  - `vendor/kenney-platformer/` (30+ unique modular island, slope, curve, moving-platform, overhang, barrel, and arrow GLBs, CC0 1.0).
  - `vendor/kenney-mini-arena/` & `vendor/kenney-racing/` & `vendor/kenney-nature/` (gates, banners, columns, statues, trophy podium, barriers, bridges, CC0 1.0).
  - `vendor/kenney-particles/` (additive textured flame, spark, star, ring, smoke sprites, CC0 1.0).
  - `vendor/polyhaven/` (skyboxes, CC0 1.0).
