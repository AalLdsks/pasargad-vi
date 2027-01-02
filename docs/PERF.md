# PASARGAD VI — mobile performance (wave 4 / v30)

Harness: work/perf30/perf.py (A238) — 915x412 landscape, isMobile + hasTouch, DSF 2, Chrome DevTools CPU throttle x4 (≈ mid-range phone), 4 scenarios (idle on foot at spawn, drive, aerial, night). The sandbox has no GPU (SwiftShader software raster), so the fps column is only RELATIVE between builds; draw calls / triangles / JS ms per frame / heap / long tasks are the reliable signals.

| build | scenario | calls | tris | tick ms (med) | render ms (med) | heap MB | long tasks ms |
|---|---|---|---|---|---|---|---|
| v28 | idle | 554 | 559k | 233 | 180 | 150 | 4308 |
| v29 | idle | 839 | 636k | 235 | 184 | 209 | 1449 |
| **v30** | idle | **271** | 687k | **131** | **95** | 226 | 1527 |
| v28 | drive | 185 | 425k | 304 | 144 | 168 | 1629 |
| v29 | drive | 200 | 478k | 368 | 164 | 181 | 2385 |
| **v30** | drive | 232 | 877k | **188** | 141 | 247 | 1148 |
| v28 | aerial | 43 | 193k | 235 | 196 | 180 | 1489 |
| v29 | aerial | 407 | 507k | 271 | 215 | 184 | 15152 |
| **v30** | aerial | **50** | 302k | 221 | 207 | 212 | 1926 |
| v28 | night | 461 | 487k | 342 | 262 | 176 | 2410 |
| v29 | night | 523 | 630k | 336 | 314 | 186 | 2322 |
| **v30** | night | 281 | 582k | 273 | 187 | 213 | 28226* |

\* one long stall while the night scenario re-lit shaders (first night switch compiles new programs: 114 vs 97). Worth pre-warming night shaders during boot next wave.

Boot (CPU x4, no net throttle): v29 title 238 s → v30 97 s (SwiftShader; real phones are far faster, ratio is what matters).
runtest --drive (no throttle): v29 535 calls / 1.62M tris → v30 324 calls / 1.66M tris, 0 errors.

## What perf30 changed
1. Pixel-ratio cap on touch devices (high 1.75, ultra 2.0).
2. Quality governor: if the engine's own resolution scaling bottoms out and fps stays < 24 for ~6 s, step one quality tier down (max once / 45 s, only with «خودکار» on).
3. Ground HLOD rebuilt (the polish27 one was the grey-screen bug: interleaved Int8 normals read as 3-wide + hidden grounds dropped on rebuild). Chunk grounds merge per 4x4 block.
4. Aerial cull of the v29/v30 near-player instanced layers.
5. Hidden profiler overlay: URL #perf30.
6. Bug sweep: the Empire quick pill covered the × of every menu sheet → hidden while a sheet is open.

## Known gaps
- Heap grew ~+40 MB from v29 (garage30 LOD0 cars 9–14k tris, micro30 kit, teaser video blob).
- Drive tris up (877k) — garage30 cars near the player; LOD1 switch distance could come in.
- Real-device fps still unmeasured (no GPU here). Next: remote device test or WebGL timer queries.
