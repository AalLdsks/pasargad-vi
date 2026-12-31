# PROGRESS

> یادداشت: مسیرهای `files/`، `build/`، `work/`، `shots/` و `backups/` در این سند به فضای کار خصوصی ساخت اشاره دارند و در این مخزن نیستند. Paths like `build/…` refer to the private build workspace, not this repo.

- 2026-12-30 18:02 base v26; wave 1 running: world27, garage27, landmarks27, polish27, people27, scout, story27.
- 2026-12-30 18:36 DAILY LIMIT hit. Nothing merged yet; latest healthy = files/PASARGAD_VI_FORGE_v26.html. Lesson: 7 parallel teams overloaded the 2-core box (load 12–15, tests took minutes) → next time max 2 teams running browser tests at once; others do Blender/asset work.
  Partial state (all on disk):
  * polish27: build/CODEMAP_forge.md done (fix: Empire is a const inside bundle, not reachable). build/patches/polish27.py (from work/polish27/pvpolish27.js via mkpatch.py) applies; UNTESTED. Toman = 1 unit→1,000 Toman (PVPOLISH.unit), HLOD chunk merge, batcher, empty-instance skip, prewarm (maybe drop), micro (button press, haptic, birds/crickets). TODO: run work/polish27/v26p.html, eye-glow fix E3 (h.m('#fffef6',.18,0,.49) and this.m("#ffffff",.05,0,.55) → ~.16), shots, critic. Stop old servers: touch work/polish27/srvB/q/STOP work/polish27/srvC/q/STOP.
  * world27: build/patches/world27.py + world27.js + Blender kit build/assets/gen_w27_kit.py (w27_kit.glb 64KB). Tehran ±778→±2376 m, ring freeway, tunnel, overpasses, 4 outer districts, gas_w27, ghost traffic, minimap layer. Fixed __w27→__w27hooked; rerun log work/world27/p3.log; TODO: check PVW27.P, fix runtime, shots, critic. Claim ids 1235,1403,748,752,753,121,122,123,145,147,148,142,155,126 only after verification.
  * landmarks27: build/patches/landmarks27.py applies, decodes 169ms no errors; Azadi/Milad Blender LODs + tower kit (12 fictional billboards), 583KB b64. Before shots done shots/landmarks27/. TODO: after shots (work/landmarks27/bg.sh after …), runtest, fix preview colour layer name "Color", critic. Edits anchors: boot(){await this.loadCity(q.city) and tower() — clash risk with world27 (window.PV=t,) none.
  * story27: research only (hooks PV.dir.start(missionObj), helper e: spot/go/say/actor/race…, phone wrap PV.ui.m.phone page "story", save in localStorage pv_story27; existing tablet story vh t1..t4). TODO: STORY_BIBLE.md + story27.py.
  * garage27: Blender car template build/assets/lib/car_template.py + cars_g27.py (Pars, 206, Dena, Shahin, Zamyad, Crown, Civic, Golf-type, S-class-type, Lada, kei van, pickup, supercar) + build_g27.py + pack_g27.py (gzip, ~65KB/car) + build/patches/garage27.py (no engine edits, chains pvAssetCar/pvAssetWheel; police/taxi variants, lamps). Only Pars packed; Pars ~7.5–8 unscored. TODO: 206 roof spike, pack all (≤900KB), runtest, shots, critic.
  * people27, scout: cancelled at the limit at the limit; check their reports/BOARD/work dirs.
  * runtest.py: --drive broken (use PV.near=car;PV.board()); fresh save PV.play() starts frozen intro → use «گردش آزاد» entry. Fix runtest first.
  RESUME ORDER: fix runtest → polish27 → landmarks27 → world27 → garage27/people27/scout → merge v27 one by one → deliver + push GitHub + report to main chat → story27.

- 2026-12-31 14:00 Tehran — v27 BUILT: files/PASARGAD_VI_FORGE_v27.html (6.51 MB) = v26 → polish27 → landmarks27 → world27 → scout_streettalk (build/merge.py). runtest --drive: 0 errors, boot 34 s, all add-on err fields null; gate views Pardis/Alborz tunnel 0 errors (shots/world27g/m_*, b_*).
  * runtest fixed: clicks «گردش آزاد» (.roam6), boards via PV.near=car;PV.board() (+PV.sit fallback, SwiftShader ~0.2 fps), --eval=JS option. build/gate_views.py = teleport views + shots.
  * polish27: Toman + wallet chip OK; HLOD ground/LOD merge turned screen GREY while driving → disabled (S.hlodOn=false), batcher+skipEmpty+prewarm kept; added E3/E4 eye catch-light emissive .49/.55→.16 (white face halos).
  * world27: late-install race fixed (waits for w.tex; ds.L threw). Tehran ±2376 m, 128 tiles, ring freeway, tunnel, Pardis towers.
  * landmarks27: Azadi/Milad Blender LODs + tower kit; milad close view +675k tris (over the 250k budget) → TODO LOD tune.
  * NOT merged: garage27 (8/13 cars built, same template look, 206 roof spike, ~6/10 → needs template redesign), people27 (white glowing faces in shots, retest with E3 fix; tris +1M lineup), story27 (not started).
  * Checklist: done 62→73 (1235,1403,121,123,748,752,155,1007 + 3 new rows), 1369 in_progress.
  * Repo: remote a00ff0e was the user's own re-minified v26 + PWA (manifest, icons, sw.js) — v27 keeps PWA via build/pwa_inject.py. repo/docs archived to build/docs_archive/ (+ remote_index_a00ff0e.html).
  NEXT: people27 retest → garage27 redesign → story27 (STORY_BIBLE) → landmarks LOD budget → HLOD fix.

- 2026-12-31 ~15:00 Tehran — v28 BUILT: files/PASARGAD_VI_FORGE_v28.html (6.68 MB) = v27 → fix28 → people27 → story27 (build/merge.py; backup backups/FORGE_v27_before_v28.html). runtest --drive: 0 errors, boot 46 s, add-on errs null; people shots + story test 0 errors on v28.
  * fix28 (NEW): the white "face halos" + blue/white dots were NOT eye emissive — bloom downsample let HDR specular fireflies (up to 14x) through. Clamp every tap to 3.5 → halos gone, lamps still bloom. shots/people27v28/sheet_v27_vs_v28.jpg. Critic 9.
  * people27: retested on v27; sangak was a single-sided sheet (black) and flapped in idle clips → removed from kits (Blender now makes it a closed slab, kept for later); canes no longer swing horizontal (no shiver clip with cane). Tris +5–13k, calls ±0. Critic 8.
  * story27 (NEW): build/STORY_BIBLE.md + build/patches/story27.js «پرونده‌ی نارنج», 5 chapters, phone «مأموریت» page section, localStorage pv_story27, window.PVSTORY27. Tested: phone page, ch1 dialogue→ride goal, ch3 start→go goal (work/story27/st.py). Full playthrough not possible in SwiftShader. Critic 8.
  * landmarks27 Milad: measured (work/landmarks27/tprobe.py) — hiding landmarks changes tris by ~0 (590–630k at the close view) → old "+675k" was streaming noise; within budget, no change.
  * polish27 HLOD stays disabled (S.hlodOn=false) — not fixed.
  * garage27 NOT merged: template still gives same cabin to all cars; build of civic/kei/shahin/volk/toro fails (TypeError 'bool' not subscriptable: side=False collides with band dict use). Needs real per-car body redesign next wave.
  * Checklist: done 73→79 (945, 76, 208 + 3 new rows 1413–1415).
  NEXT: garage27 redesign (distinct silhouettes, fix side=False bug), story27 ch2+ cutscene polish/radio hook, HLOD fix, police/EMS fleet, rigged Blender characters.

- 2026-12-31 21:05 Tehran (daily report fire) — no work since v28 report → no report sent. Quota free (daily 22%), so continued: garage27 side=False crash FIXED in build/assets/cars_g27.py (glass rows now ignore bool 'side'; trim band uses sideTrim/side is not False; backup cars_g27.py.bak_fire1). Spec+template stage now passes for all 13 cars up to the Blender-only step (mathutils). Blender NOT on PATH in this sandbox anymore → run work/setup_env.sh before the next build. Still needed: real per-car silhouettes (same cabin issue), then build/pack/runtest/critic.

- 2027-01-01 03:20 Tehran — user: "continue, masterpiece". Repo clone already in sync with origin/main (914dd93). WAVE 3 (v29) dispatched: w3-repo (GitHub audit: README/LICENSE all-rights-reserved/description/Pages/PWA sw cache/docs CHANGELOG + docs/screenshots before/after), w3-street (street29.py shops w/ shutters+vitrines+signs, bakery, supermarket, cafe, pharmacy, mechanic w/ car on lift, gas, carwash + life), w3-civic (civic29.py apartments balconies/coolers/night windows, construction+crane, school, mosque, hospital+ambulance, movers), w3-garage (garage29.py real per-car silhouettes; Blender-only phase A, then 1 short test). Then: story «پرونده‌ی نارنج» full test, mobile fps test, new people. Every big change: before/after shots → repo docs/screenshots/vNN + README «قبل/بعد», mention in main-chat report.

## REPORTS
- 2026-12-31 14:03 v27 → main chat report sent (73/1412 done, 24 in progress), GitHub a3a3502 pushed (index.html with PWA, README v27 + All rights reserved, docs/). Repo description NOT changed (no API endpoint available) — README carries the version name.
- 2026-12-31 ~15:10 v28 → main chat report sent (79/1415 done, 23 in progress), GitHub 914dd93 pushed (index.html with PWA, README v28, docs/ + STORY_BIBLE).
