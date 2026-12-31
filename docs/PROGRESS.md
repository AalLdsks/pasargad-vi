# PROGRESS (FORGE project 0a54cb24)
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

- 2026-12-31 14:30 Tehran — v27 BUILT: files/PASARGAD_VI_FORGE_v27.html (6.51 MB) = v26 → polish27 → landmarks27 → world27 → scout_streettalk (build/merge.py). runtest --drive: 0 errors, boot 34 s, all add-on err fields null; gate views Pardis/Alborz tunnel 0 errors (shots/world27g/m_*, b_*).
  * runtest fixed: clicks «گردش آزاد» (.roam6), boards via PV.near=car;PV.board() (+PV.sit fallback, SwiftShader ~0.2 fps), --eval=JS option. build/gate_views.py = teleport views + shots.
  * polish27: Toman + wallet chip OK; HLOD ground/LOD merge turned screen GREY while driving → disabled (S.hlodOn=false), batcher+skipEmpty+prewarm kept; added E3/E4 eye catch-light emissive .49/.55→.16 (white face halos).
  * world27: late-install race fixed (waits for w.tex; ds.L threw). Tehran ±2376 m, 128 tiles, ring freeway, tunnel, Pardis towers.
  * landmarks27: Azadi/Milad Blender LODs + tower kit; milad close view +675k tris (over the 250k budget) → TODO LOD tune.
  * NOT merged: garage27 (8/13 cars built, same template look, 206 roof spike, ~6/10 → needs template redesign), people27 (white glowing faces in shots, retest with E3 fix; tris +1M lineup), story27 (not started).
  * Checklist: done 62→73 (1235,1403,121,123,748,752,155,1007 + 3 new rows), 1369 in_progress.
  * Repo: remote a00ff0e was the user's own re-minified v26 + PWA (manifest, icons, sw.js) — v27 keeps PWA via build/pwa_inject.py. repo/docs archived to build/docs_archive/ (+ remote_index_a00ff0e.html).
  NEXT: people27 retest → garage27 redesign → story27 (STORY_BIBLE) → landmarks LOD budget → HLOD fix.

## REPORTS
