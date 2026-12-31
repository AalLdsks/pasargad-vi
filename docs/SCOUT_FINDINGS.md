# SCOUT FINDINGS — PASARGAD VI FORGE (scout A228)
Started 2026-12-30 18:35 Asia/Tehran. Sources are read-only; nothing was copied from tokens/.env/keys/DBs.
Status values: `new` (not in FORGE, not in checklist) · `ck:<id>` (already an idea in checklist.csv) · `in-forge` (FORGE v26 already has it) · `patch` (built by scout as a patch candidate) · `queued` (added to checklist by scout, id given).
Priority: P0 = do next wave, P1 = high, P2 = nice, P3 = later.
Re-scan: `python3 build/scout_diff.py` lists source files changed since `build/scout_manifest.json`.

---------------------------------------------------------------------------------------------------
## ★ STORY (for w1-story — read this first)
Everything below is **inspiration + Persian content we own** (the user's own older projects). Web material is craft knowledge only, no text copied. All names fictional; keep to content rules (no real people, no ethnic insults, non-sexual).

### S-A. Mission structure that already fits Pasargad (from the user's own Design Book)
Source: `/workspace/projects/e64c693c-be73-4147-8696-dcc16d752bd5/files/PASARGAD_Design_Book_Part1.md` (§1.1–1.5) and `PASARGAD_Review_Master.md` (§3–§6).
1. **Five beats per mission** — 🪝 hook (giver speaks in own voice: what/where/until when/risk/reward in Toman, shown *before* accepting) → 🧰 prep (2–4 choices: tool, partner or route, each with a *visible* effect later) → 🎬 timed scene (2–4 real mechanic steps, ≥1 timed, no answer given in its own text) → 🌀 twist (picked at random from a table of 3–6 per mission so replays differ) → 📰 consequence (receipt, character reaction, newspaper/radio headline, effect on a district or market).
2. **Mission card** for writers: code · giver · economy tier · genre · duration · prerequisite (bond ≥ n) · steps (mechanic codes) · twist table · fail penalty · reward source.
3. **Three failure grades**: 🟡 limping (less pay, continue) · 🟠 escaped (no pay, no fine, if you took the escape route) · 🔴 caught (fine/stars/court). Fine never > 25 % of the mission pay. *Failure has a scene too.*
4. **Clue notebook** (max 8 open clues): clues are *collected* in search/document/photo/dialogue steps and *spent* in contradiction/lock/route steps; they expire after 24 h or mission end → answers live in the player's head, not in the question.
5. **26 mechanic catalogue** M01–M26, most map 1:1 to 3D FORGE: M01 reaction window, M02 mastermind lock, M03 sequence memory, M04 rhythm, M05 node map, M06 chase, M07 patrol pattern (stealth), M08 skill dice, M09 bluff duel, M10 auction, M11 find the contradiction, M12 haggling, M13 cargo packing, M14 hold the gauge, M15 hidden search, M16 order rush, M17 aim bar, M18 route by clues, M19 crew roles, M20 stealth, M21 match documents, M22 branching talk with memory, M23 ordered assembly, M24 stacked risk, M25 framing a photo (→ FORGE photo mode), M26 recipe mixing.
6. **Standard end screen** (ported layout): result + stars, pay ← *which account it came from*, hot money, deductions, bond +1, new nickname, one radio line from the giver, buttons [launder] [next job] [home].

### S-B. Fifteen "masterpiece" set-pieces already pitched by the user (Review_Master §6)
Reusable as 3D missions (rename characters that belong to the Telegram bot cast):
Yalda kursi night with real Hafez omen + stealing the neighbour's watermelon · red-envelope treasure hunt in 4 pieces (bazaar, café, pier, kursi) · **grandmothers' basement** hideout where an old lady blocks the patrol with a tray of āsh · **the Great Pickle Heist** from Haji Khiarshoor's warehouse (sleepy guard, chase in a pickle van) · Yalda-night bank job with the crew in party clothes carrying pomegranate trays · **night train to Mashhad** (robbery, suspicious passenger, dropped in the desert) · **rooftop chicken thief** chase with a golden rooster · **fake-painting auction** (spot the original among three or lose face) · **three-act courtroom** (defence, witness, final blow by a sharp-tongued lawyer, golden-gavel judge) · "10 minutes inside" prison vignettes (cutlet smuggling, spoon tunnel) · **road radio**: every trip = 3 legs × one real incident (checkpoint, flat tyre, lost passenger, smuggled goat) · **night convoy** with escort/lead/driver roles · comic contraband (lavashak, satellite dish, fake cologne) instead of drugs.

### S-C. Casts ready to drop in (Persian, fictional)
- **Heist crew** (b24 `l24src/h_heist.js`): رها «صفر و یک» hacker (blinds cameras) · کیوان (knows the job, rushes) · پسرخالهٔ میلاد (cheap… and risky) · آرمان «لاستیک‌سوز» (never caught) · بابک ex-taxi driver · سهیل (rookie but bold) · بهرام (his size is enough) · نیما (louder than himself). Each has skill + % cut; plan board: approach silent/loud, getaway car (SHAHAB moto = weave through traffic; sedan = roomy & tough); vault drill tap-mash; hacker symbol-sequence; "20 s of silence" bonus. FORGE has a heist (pvheist) — use the crew/cut/plan board to deepen it (ck:550).
- **Street rivals** (b24 races): رخش (orange), کازه, سیمرغ, زاگرس, البرز — rival cars with a colour identity; "Rakhsh's driver owes Milad money and ran" → chase-and-pin mission.
- **Gangs + barks** (b24 `i_gangs.js`): خاندان شاهین / کیانی‌ها / دار و دستهٔ عافی; barks «این‌جا محلهٔ ماست.» «راهتو بکش برو.» «دنبال دردسری؟»; turf war = spray 3 walls then defend the flag; daily turf income; black-market dealer lines «سریع انتخاب کن، این‌جا جای موندن نیست.» (FORGE already has gangs; verify names before reuse.)
- **Crime families** (bot `data/mafias.json`, 12 families, boss + one-line creed + motto + trial). Strong lines, e.g. «تو این شهر هیچ‌چیز مجانی نیست، جز احترام.» / «هر دیواری یه در پشتی داره.» / «امضا کن. همیشه یه قیمتی هست.» ⚠ several are tied to real nationalities — re-home them as fictional districts/brands before use.
- **Urban legends** (bot `data/haunts.json`): بی‌چهره «کسی منو دید؟», پژواک (unknown caller who tells *your* secret), آسانسور سرخ «طبقهٔ ۱۳… باز میشه.», آینه‌بانو, مترسک خاموش, نامهٔ سیاه (chain letter), مهٔ گمشده → night-only side stories / easter eggs (ck:A13 secrets area).
- **Story opening already in FORGE**: عمو ناصر, the shattered «لوح زرین پاسارگاد» held by six "wolves" — the story team should keep that spine.

### S-D. Storylet banks (huge, Persian, already written)
- `75060afc…/work/src/gtalife_r122/data/route_events.json` — 32 driving events with 2–3 choices and weighted outcomes (red light, …) → **road-trip storylets** on `PV.travel` and long highway drives.
- `…/data/moments.json` (188 KB) — place-bound micro-choices (café, bookshop café, cat café, rooftop, student café, fortune café…) with mood/rep effects → **interior storylets** for PV.inside.
- `…/data/calendar.json` — Iranian calendar: Nowruz, Sizdah-be-dar, Saadi/Ferdowsi/Attar days, Haft-sin, overheard lines, konkur → **daily calendar flavour** (greeting, shop decor, radio line).
- `…/data/jobs.json` — 404 jobs, each with place, tools, two sensory lines, 5 rank titles and scenarios → side-jobs and ped professions.
- `…/data/crimes.json` — small street crimes with tension "frames", win and fail texts.
- `…/data/foods.json` — 43 Persian dishes with price/satiety/buff + sensory description → restaurant menus.
- `/workspace/work/b23/IDEAS.md` — 200 "living world" ideas incl. 8 lives with distinct lifestyles (rich/athlete/artist/mechanic/social/explorer).
- `/workspace/work/b23/LIFE23_NOTES.md` — **city memory**: a citizen you helped (lost kid, delivery, taxi…) reappears later, greets you and gives a gift; friends who miss you after 4 days; birthdays.
⚠ `data/chat.json`/`personas.json` contain adult-intent keyword lists — do NOT port those; only the greeting/compliment lines are usable.

### S-E. Craft from the open web (inspiration only, no text copied)
1. **Storylets / quality-based narrative** — content + prerequisites + effects; pick eligible ones by priority/frequency. Lets episodic side stories feed a big arc without rewriting it. Emily Short: https://emshort.blog/2019/11/29/storylets-you-want-them , https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures
2. **Rule-database barks (Valve, Elan Ruskin GDC 2012)** — every bark is a rule with criteria over world facts; the *most specific* matching rule wins; facts include memory ("said X 30 s ago") so characters don't repeat and can cascade special→general. https://www.valvearchive.com/Presentations/GDC%202012/GDC2012_Ruskin_Elan_DynamicDialog.pdf — scout_streettalk is a first, simple step toward this; next step = a tiny rule DB (P1).
3. **Remove time dependencies** in open-world missions: rephrase "A then B then C" as "A, B, C in any order"; gate only where the story must. https://www.gamedeveloper.com/design/embracing-the-chaos-freedom-as-the-cornerstone-for-open-world-mission-design
4. **360 approach** (Ubisoft): objectives inside concentric engagement zones, players can arrive from any side; plan on a 2D top-down first; a discovery grid spaces POIs. https://gameindustrylibrary.com/documents/360-approach-for-open-world-mission-design-in-far-cry-and-assassin-s-creed
5. **Rockstar practice**: blur on-mission/off-mission; "there is an optimal escape route but any escape works"; pull missions out of the main flow into optional ones; spread content so no map region is empty (missions are *moved* to fill gaps). https://www.ign.com/articles/gta-6-the-big-interview , https://www.gamesradar.com/games/open-world/gta-5-dev-says-rockstar-would-transplant-entire-missions-to-make-sure-there-isnt-any-section-of-the-map-missing-content-missing-gameplay-even-when-that-meant-starting-from-scratch/
6. **Build missions around NPC drama**, write scripted missions as mini-adventures (Witcher 3 model). https://www.gamedeveloper.com/design/open-world-level-design-the-full-vision-part-4-5-
7. **Open-world fatigue**: too many map icons/landmarks → "exploration anxiety"; show ~6 meaningful choices, not 24. https://www.pcgamer.com/games/action/players-dont-explore-former-grand-theft-auto-6-and-red-dead-online-designer-lays-out-the-perils-of-open-world-fatigue/
8. **Authoring tools** (MIT): ink/inkjs (https://github.com/y-lohse/inkjs, MIT, © inkle Ltd + contributors) or Yarn Spinner core (MIT). For a single-file game a hand-rolled storylet JSON is lighter; inkjs is the option if writers want branching scripts with state.

---------------------------------------------------------------------------------------------------
## FINDINGS TABLE
| # | source path | what it is | why it helps FORGE | target team/agent | P | status |
|---|---|---|---|---|---|---|
| 1 | work/b44/alive44.js (SAY lines), b44/c44/src/c_shops.js SAY | ~70 Persian street-talk lines: greetings, weather, night, vendor/buyer haggling, bakery queue, football kids, fender-bender argument, sale barker | FORGE peds are silent; bubbles make streets feel alive at 0 draw calls | scout (done) / A104 | P0 | patch: scout_streettalk |
| 2 | b24/l24src/d_wanted.js | police radio dispatch with compass direction, lost-contact / spread-out lines, busted (fine / bribe / jail hours), hospital wake-up bill, hide behind bin, respray to lose cops, spike strips | FORGE (pvchase) only toasts on star *increase*; no running commentary or direction | scout (done) / A21 | P0 | patch: scout_dispatch |
| 3 | b44/c44/src/c_shops.js HOURS / HOURS_FRI | per-shop-type opening hours incl. **Friday** table (bakery 5:30–13:30 & 15:30–21, bank 7:30–14, pharmacy 24h…) with smooth `openness()` | Empire already shows «بسته • x تا y»; add Friday rules + smooth shutter state for facades | landmarks27 / world27 | P1 | queued |
| 4 | b44/c44/src (b_draw, d_street, f_events) | shutters, neon «باز است», AC units, dishes, laundry lines, daily random «حراج ٪۵۰» sale boards, street musician with tar 17–23h (not in rain), kids, cats | micro-details for facades; daily sale = reason to visit shops | landmarks27 (facade kit) | P1 | queued |
| 5 | b44/perf44.js + PERF44_NOTES | adaptive quality Q44 (auto/high/balanced/battery), 30 fps battery pacing, textContent de-dupe, ped sprite cache, menu-open tap guard | battery mode + HUD DOM de-dupe are directly portable to FORGE | polish27 | P1 | queued |
| 6 | b44/alive/src a1_cars, a2_lights | car body motion (dive/squat), occupants visible, honks between NPC cars, horn reactions | FORGE has suspension; NPC-vs-NPC honk/argue scenes missing (ck:674) | A20 | P2 | ck:674 |
| 7 | b24/l24src/e_theft.js | car theft: smash window (instant alarm) vs lockpick needle mini-game vs hot-wire colour sequence; lockpick kit wears out; chop shop with daily export order ×1.6 | FORGE stealing is instant; a 3-way theft choice adds skill/risk | A21 / A18 | P1 | queued |
| 8 | b24/l24src/i_gangs.js | turf war: spray 3 walls → defend flag; daily turf income; retaliation; black-market items (pro lockpick, **police radio jammer**, **fake plate = −2 stars once**, mask +15 % loot) | concrete, small, data-driven items for FORGE black market | A19 gangs | P1 | queued |
| 9 | b24/l24src/g_missions.js | race defs with betting (0/1M/3M/10M Toman), rivals with colour identity, chase-and-pin, foot chase of bag snatcher in night bazaar, store robbery, dry-port smuggling, drift lot | ready mission specs (checkpoints are 2D coords → re-place on FORGE roads) | A18 / story | P1 | queued |
| 10 | b24/l24src/h_heist.js | heist plan board: crew of 3 roles from 8 named NPCs with skill/cut, approach silent/loud, getaway car choice, drill mash, hacker sequence | deepens pvheist (ck:550) | A18 / A32 | P1 | ck:550 |
| 11 | b24/c24/src/c1_catalog.js | 52-vehicle catalogue with Persian names + one-line descriptions, class, price (Toman), speed/acc/top, paint palettes `IRP` (Iranian street colours) | names/descriptions & IRP palette for garage27 Blender cars and traffic colour mix (ck:1137) | garage27 | P1 | queued |
| 12 | b24/msrc/b_roads.js, a_core.js | 342-road macro map of 8 Iranian cities streamed | layout ideas for world27 (inter-city roads) | world27 | P3 | new |
| 13 | b23/human23.js + h23src | 2D IK walk/idle/face system: blink, gaze, breathing, idle fidgets (look at watch, fix clothes, hands in pockets) | idle fidget list maps onto FORGE bones (ck:21–40 area) | people27 | P2 | queued |
| 14 | b23/life23.js lsrc l2_needs | 9 needs with off/light/full modes | FORGE has hunger? optional needs layer | A13 | P3 | new |
| 15 | b23/LIFE23_NOTES §Specials | city memory: helped citizen reappears + gift; friends miss you; birthdays (40-day cycle); fame selfies (followers ≥400) | emotional glue between missions; cheap to build on PV.crowd | A104 / story | P1 | queued |
| 16 | b23/WORLD23_NOTES | 15 regions incl. forest, Alborz snow+tunnel, desert, ghost town, island causeway; railway with 7 level crossings; snow covering by surface | biome/landmark checklist for world27 | world27 | P2 | ck (many A5/A27) |
| 17 | b22/SYSTEMS22_NOTES | holidays: Yalda season Dec 14–24 (main night 20–22), Chaharshanbe-suri, Nowruz events | calendar triggers; today is in Yalda window → seasonal content | A13 / story | P1 | in-forge (یلدا ×16) — extend |
| 18 | b22/SYSTEMS22_NOTES §Money | DOM MutationObserver converting stray «$» to تومان | polish27 already does pvToman; observer is a safety net for Empire strings `'۷۰ $'` | polish27 | P2 | queued |
| 19 | b22/WORLD22_NOTES | 9 district names: محله شمالی، مرکز شهر، مهرآباد، شهرک هنر، مرکز مالی، بلوار شرق، محله بازار، منطقه صنعتی، بندر آزاد | naming pool | world27 | P3 | new |
| 20 | bot data/route_events.json | 32 road incidents with choices & outcomes | road-trip storylets (story S-D) | story / A43 | P1 | queued |
| 21 | bot data/moments.json | ~hundreds of place micro-moments with choices | interior storylets | story / A13 | P1 | queued |
| 22 | bot data/calendar.json | Iranian cultural days + texts | daily flavour line / radio | story / A23 | P2 | queued |
| 23 | bot data/jobs.json | 404 jobs, ranks, sensory lines, scenarios | side jobs & ped professions (ck:873 job tiers) | A33 | P2 | ck:873 |
| 24 | bot data/foods.json | 43 dishes, price/buff/desc | restaurant menus in PV.inside.eat | A13 | P2 | queued |
| 25 | bot data/crimes.json | snatch/shoplift… with witness chance, tools, frames | petty-crime layer | A21 | P2 | queued |
| 26 | bot data/police_relations.json | 5 police-relation tiers (cooperator…enemy) with arrest multiplier & patrol | long-term police reputation beyond stars | A21 | P2 | queued |
| 27 | bot data/mafias.json | 12 crime families, boss lines, trials (e.g. 10 s oath of silence: press nothing) | faction flavour; the "do nothing for 10 s" trial is a gem | story / A19 | P2 | queued (re-home nationalities) |
| 28 | bot data/haunts.json | 8 urban-legend entities + lines, night-only | night secrets | A13 / story | P2 | queued |
| 29 | bot data/people.json | big Persian first/last names (m/f, incl. Kurdish/Azeri), nicknames, traits | ped names for PV.crowd `.name` | A104 | P1 | queued |
| 30 | e64c693c Design Book §1 | 5-beat mission engine, 26 mechanics, 3 fail grades, clue notebook, end screen | mission framework for 3D | story | P0 | queued |
| 31 | e64c693c Review_Master §6 | 15 set-piece mission pitches | content | story | P1 | queued |
| 32 | 75060afc/pasargad_ref/IDEAS_*.md | bot-era idea batches (micro panels, combat panels, per-system) | mostly Telegram-UI specific; skim only | — | P3 | new |
| 33 | b23/IDEAS.md | 200 living-world ideas | mostly already mirrored in checklist (A2/A3/A5) | — | P3 | ck (many) |
| 34 | b44/alive44 horn reactions | peds react with a line when player honks | done in scout_streettalk | scout | P0 | patch |
| 35 | web: drawcall-ai/lod (MIT) | three.js LOD lib: simplified meshes, baked low-poly, impostors, instancing, dithered fades by screen size | reference for world27/landmarks27 far LODs | world27, landmarks27 | P1 | new (ref) |
| 36 | web: shota-hamamatsu/three-auto-lod (MIT) | meshoptimizer-in-worker auto LOD with screen-space error, InstancedLod | runtime LOD gen for Blender GLBs without re-export | garage27, people27 | P2 | new (ref) |
| 37 | web: vladi21k/3DSceneRenderer (MIT) | streamed 40 m chunks, 3 rings (200/680/1400 m), **time-sliced builds ~7 ms/frame nearest-first**, background shader-compile + 2 MB/frame vertex upload budget | exactly the runtime-compile hitch gfx reported (BOARD 2026-12-29) | world27, polish27 | P0 | new (ref) |
| 38 | web: AskAlice/threejs-worldgen (Apache-2.0) | crowd pkg: ORCA avoidance, LOD: near instanced per-part, far = GPU-baked animation texture in 1 call; scatter pkg: blue-noise tiles + octahedral impostors | far crowds/trees on mobile | people27, world27 | P2 | new (ref) |
| 39 | web: sweriko/Horde (MIT) | octahedral-impostor crowd (WebGPU/TSL) | far crowd concept (needs WebGL port) | people27 | P3 | new (ref) |
| 40 | web: GuestGD/threeSBML (no license!) | skinned BatchedMesh LOD + animated impostors, 30k agents | technique only — **no license, do not copy code** | people27 | P3 | ref only |
| 41 | web: Antonio-R1/engine-sound-generator (MIT), rawcommit-dev/engine-sound-synth (MIT) | procedural engine audio: firing freq = rpm/60 × cyl/2, intake/block/exhaust separate, AudioWorklet | richer FORGE engine sound per car class (4-cyl Pride vs V8) at 0 asset bytes | polish27 / A23 | P1 | new (ref) |
| 42 | web: icurtis1/raycast-vehicle (MIT), pmndrs/cannon-es (MIT) | raycast vehicle tuning reference | handling tuning numbers only (FORGE has own physics) | A1 | P3 | new (ref) |
| 43 | web: gkjohnson/three-mesh-bvh (MIT) | BVH raycasts | fast LOS / camera collision vs Blender buildings | world27 | P2 | new (ref) |
| 44 | web: y-lohse/inkjs (MIT) | ink runtime | branching dialogue authoring | story | P2 | new (ref) |
| 45 | web: Valve dynamic dialog (GDC 2012) | rule-DB barks, most-specific-wins, memory facts | next step for street talk / police radio | A104 / story | P1 | queued |
| 46 | web: emshort storylets | storylet/QBN design | side-content architecture | story | P1 | queued |
| 47 | b44/c44 f_events (sale) + scout_streettalk | daily per-shop sale & barker line | reason to enter shops | A13 | P2 | queued (with #4) |
| 48 | b24/l24src/d_wanted.js busted flow | busted card: pay fine / bribe officer (chance %) / jail N hours | FORGE bust consequence check needed (رشوه ×2 in FORGE) | A21 | P2 | queued |
| 49 | b24/l24src/d_wanted.js respray | enter workshop calmly → respray (cost) → cops lose you; fails if seen entering | classic GTA loop; FORGE has «رنگ‌کاری» ×2 (verify) | A21 / garage | P1 | queued |
| 50 | 92bc5309/work/b22s p2_data.js, p5_missions.js | B22 systems data (missions, empire, phone) | mostly superseded by FORGE Empire; skim for phone app ideas | A23 | P3 | new |

---------------------------------------------------------------------------------------------------
## PATCH CANDIDATES (built by scout)
See bottom section "Patch results" (filled after tests).

---------------------------------------------------------------------------------------------------
## CREDITS / LICENSES
No third-party code is included in the scout patches. Text lines in the patches come from the user's own earlier builds (b44 alive44/city44, b24 life24) plus a few new lines written by the scout.
References (licence checked via GitHub API 2026-12-30; credit line to use if code is ever ported):
- three.js — MIT — "three.js © 2010-present three.js authors" (already in FORGE)
- drawcall-ai/lod — MIT — "@drawcall/lod © its authors, MIT"
- shota-hamamatsu/three-auto-lod — MIT
- vladi21k/3DSceneRenderer — MIT
- AskAlice/threejs-worldgen — Apache-2.0 (keep NOTICE + licence text if ported)
- sweriko/Horde — MIT
- Antonio-R1/engine-sound-generator — MIT · rawcommit-dev/engine-sound-synth — MIT
- icurtis1/raycast-vehicle — MIT · pmndrs/cannon-es — MIT · dimforge/rapier.js — Apache-2.0
- gkjohnson/three-mesh-bvh — MIT
- y-lohse/inkjs — MIT (© inkle Ltd, inkjs contributors) · Yarn Spinner core — MIT
- ⚠ NO licence (reference only, never copy): mirzaaghazadeh/meridian-engine, GuestGD/threeSBML
- Story craft sources (articles, cited for ideas only): emshort.blog, Valve/GDC 2012 Ruskin, gamedeveloper.com, gameindustrylibrary.com, IGN, PC Gamer, GamesRadar.
