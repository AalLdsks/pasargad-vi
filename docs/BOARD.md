# تخته‌ی هماهنگی ایجنت‌ها (A106) — مرحله‌ی «سوپر پرو»
قانون: هر ایجنت قبل از شروع این فایل را بخواند و بعد از پایان یک بلوک کوتاه به «گزارش‌ها» اضافه کند (فقط اضافه، پاک نکن):
`## <زمان> <ایجنت>: ساختم: … | فایل‌ها: … | یاد گرفتم: … | روی کار کی اثر دارد: … | هشدار: …`

## قرارهای مشترک
- پایه: files/PASARGAD_VI_IMPERIAL_v9.html → بعد از پیوند (A91) پایه‌ی جدید work/v9p.html و بعد files/PASARGAD_VI_v10.html.
- هر افزونه اسکریپت جدا با id خودش (pvXXX) قبل از </body>؛ پچ موتور فقط با match شمرده‌شده.
- ترتیب ادغام v10: v9_port → a101_fix (--skip brands_cars) → a47_gas → a48_body → a104_npc → a103_world → … ؛ بعد هر ادغام: runtest + build/regress (A92) + ایرادگیر ≥۸.
- اندازه‌ی شهرها (تصمیم): تهران ~۲۴۰۰ متر، اصفهان ~۱۵۰۰×۹۲۳، بناها ۱:۱ (A89).
- قوانین محتوا: build/A101_RULES.md (کشور و گروه خیالی، بدون توهین قومی).
- بودجه‌ی موبایل: هر افزونه گزارش draw call/مثلث قبل و بعد بدهد (A87).

## قانون A109 (صرفه‌جویی توکن، الزامی)
- هرگز کل HTML را نخوان یا بازنویسی نکن؛ فقط grep و خواندن تکه‌ای، پچ شمرده‌شده.
- افزونه‌ها ماژول جدا در build/patches/؛ چسباندن با اسکریپت.
- تست و عکس فقط با build/runtest.py، build/regress/، tools/.
- گزارش کوتاه؛ مصرف تقریبی خودت را بنویس.

## اتاق فکر (A106) — فقط برای تصمیم‌های مهم
اعضا: مغز متفکر (داور) + هنرمند، مهندس، بازیکن، اقتصاددان بازی، منتقد سخت‌گیر. خروجی هر جلسه: build/council/<موضوع>.md با گزینه‌ها، استدلال، رأی و تصمیم نهایی.

## گزارش‌ها
## 2026-12-27 11:40 coordinator: A101 audit ready (build/A101_AUDIT.md); a89 OSM data ready (data/pv_*.json, build/A89_PLAN.md); A90 crime ideas 1189–1222 in checklist.

## 2026-12-28 11:00 style (A16+A177+A182+A188+A179) — API لیوری برای بقیه (به‌ویژه tuning)
- افزونه: build/patches/style.py (style_liv.js + style_main.js → `<script id="pvstyle">`)، یک پچ موتور شمرده‌شده: `PV.save9()` (آبجکت ذخیره q) و `PV.emp9` (Empire).
- `window.PVSTYLE.applyLivery(car, id|null)` → روی ماشین fleet اعمال می‌کند؛ ماشین شخصی (car.mine>=0) در `q.cars[i].liv` ذخیره می‌شود.
- `PVSTYLE.liveries` (لیست)، `PVSTYLE.register({id,n,d,price,rough,metal,side(ctx),top(ctx),finS?,finT?,lock?})` برای افزودن رپ تازه (در کارگاه هم نمایش داده می‌شود).
- `PVSTYLE.makeCanvas(id)` → `{A:1024² رنگ, F:512² فینیش R=زبری G=فلز B=نور}`؛ چیدمان اطلس: ردیف 0..384 بغل راست (جلو سمت چپ)، 384..768 بغل چپ (آینه، متن خوانا با `txt`)، 768..1024 نمای بالا. `PVSTYLE.region(ctx,scale,fSide,fTop)` و `PVSTYLE.motifs` (اسلیمی، کاشی هشت‌پر، شمسه، سیمرغ، اژدها، موج، ابر، ماسکوت، استیکر، شعله، کربن).
- رندر: یک مش overlay روی بدنه‌ی instanced (همان ژئومتری ms، فقط ناحیه‌ی رنگ aL.x، triplanar)، حداکثر ۴ ماشین (low: ۲) = +۱ تا ۴ draw call فقط وقتی لیوری هست.
- قانون کاربر: اسم مدل‌های ایرانی می‌ماند؛ هیچ لوگوی کارخانه روی بدنه نیست (استیکرهای ما همه خیالی‌اند: روغن آرش، تایر تهمتن، سیمرغ اسپرت).
## 2026-12-28 11:20 A75 tuning (شروع/هماهنگی): افزونه‌ی جدا build/patches/tuning.py → <script id="pvtuning"> (window.PVTUNE). قلاب‌های موتور مستقل از style: `PV.tq13()` (سیو) و `d.low13` (ارتفاع کیت). F.put/F.draw را wrap می‌کند (بعد از اصلی صدا می‌زند، زنجیره‌ی style را نمی‌شکند). رنگ کندی = car.col + P.paint4؛ لیوری style (car.liv9) دست نمی‌خورد؛ در کارگاه کایدو اگر window.PVSTYLE.openShop باشد ردیف «رپ و لیوری» به آن وصل است. دکمه‌ی رادیو: ⛑️ (#pvHelmBtn) کنار 🖌️ شما. سیو: q.tune13. هشدار به style: init شما در v13_style روی صفحه‌ی title خطا می‌دهد (mesh=null در P.scene.traverse قبل از play).

## صف بعد از ادغام v13 (درخواست کاربر ۲۰۲۶-۱۲-۲۹ ۰۴:۱۳، refs build/refs/user_1229/، منتقد ≥۸)
- v14-ride: ebike کراس برقی لاستیک پهن (برند خیالی، صدای برقی، با کلاه tuning) — تیم tuning.
- v14-wardrobe: لباس/موی NPC + کمد بازیکن (تیم خیالی، بدن طبیعی متنوع، غیرجنسی) — با body/souls.
- v14-force: نیروی ویژه‌ی تاکتیکی ۴-۵ ستاره + پوشش‌گیری، و UGV شش‌چرخ کشور خیالی در پایگاه/تحت تعقیب بالا + ماموریت سرقت.
- v14-touch: HUD لمسی کامل موبایل (خودکار روی لمسی)، اول از همه چون همه را روی گوشی بهتر می‌کند.
- فقط یک مرورگر همزمان (بار سرور دلیل گیر کردن همه‌ی v13 بود).

## قانون کاربر ۲۰۲۶-۱۲-۲۹ ۰۴:۱۸ (برای همه، الزامی)
- ابتکار آزاد و کار بی‌نظیر، ولی دقیقاً طبق نقشه: گرافیک → ادغام v13 (qa → gfx → places → body → souls → style+tuning) → v14 (HUD لمسی، موتور برقی، کمد لباس، نیروی ویژه، ربات) → A103/A89 و بقیه‌ی چک‌لیست.
- ادغام فقط وقتی: فرق قبل/بعد در عکس هم‌زاویه چشمگیر + منتقد ≥۸ (هدف ۹) + صفر خطا + بدون رگرسیون.
- A106 رهبر + اتاق فکر روی این BOARD تصمیم‌های مهم را ثبت می‌کند.
- تا ۹۸٪ سهمیه ادامه؛ هیچ کار نیمه‌کاره در فایل نهایی.
- صف v14 (اضافه ۰۴:۴۲، refs build/refs/user_1229b/): نقاب‌دارها، اسکین سوار آتشی ایرانی، لیوری اژدها/کاشی روی هایپرکار خیالی، ماشین عضلانی رپ آبی، لباس یلدا + رویداد، لیوری ایتاشای GT3 + پیست + استودیو لیوری.
- اولویت اول کاربر: گرافیک خیلی بالا + روانی؛ ۶۰fps پایدار روی اندروید میانی (کیفیت خودکار، LOD، instancing، پخش کار بین فریم‌ها). هر گزارش: fps میانگین و ۱٪ low.
- Blender headless asset pipeline pilot (build/assets/): glTF + meshopt embedded base64, budgets car ≤150KB; roll out only if critic ≥8.

## قانون بلندر (کاربر ۰۴:۴۸) — بعد از موفقیت آزمایشی (۴۰۵ + نما، منتقد ≥۸)
- بلندر ابزار اصلی ساخت دارایی برای همه‌ی تیم‌های بصری: همه‌ی ماشین‌ها، کیت ماژولار نمای ایرانی (A105)، نشانه‌ها (آزادی، نقش جهان، پاسارگاد…)، شخصیت با ریگ و action، کلاه، موتور، ربات، پراپ خیابان، درخت، بافت، بیک نور/AO.
- ابزارها: Geometry Nodes (نما و پراکندگی)، modifiers، بیک Cycles، decimate/LOD، UV خودکار، ریگ و action.
- چیدمان شهر و نقشه رویه‌ای در three.js می‌ماند و قطعه‌های بلندر را instance می‌کند؛ هرگز صحنه‌ی کامل شهر اکسپورت نشود.
- هر دسته: عکس قبل/بعد، بودجه‌ی حجم، تست fps (میانگین + ۱٪ low). حداکثر ۲-۳ تیم همزمان. ترتیب: گرافیک → v13 → v14.
- DEADLINE v13 تا ۰۸:۴۵ تهران: هر تیم تا ۰۷:۴۵ نتیجه‌ی قابل ادغام (منتقد ≥۸، صفر خطا، عکس) بدهد؛ بقیه بعد از تحویل ادامه.

## 2026-12-29 05:25 style+tuning fix team (A16+A75+A177+A182): هر دو افزونه بوت می‌شوند و merge-ready هستند
- ساختم: رفع کرش TypeError null.constructor در هر دو. style: کلاس Texture تنبل (texClass() داخل material؛ اولین مش بافت‌دار → scene.environment/background → fleet.mat) + boot() با تکرار تا ۲۴۰ بار. tuning: init فقط بعد از PV.mode==='play'، همه‌ی کلاس‌ها از صحنه با fallback (InstancedMesh از صحنه/bk/crowd، وگرنه زیرکلاس حداقلی از Mesh)، retry.
- تنظیم روی عکس‌ها: کلاه (0,.085,-.018) scale 1.1 rot -.14 → مو کامل پوشیده؛ لبه‌ی آفتابی کلاه برعکس بود (رو سیاه، زیر رنگی) → پوسته‌ها جابه‌جا شد؛ استیج کلاه بدون کلاه/مو؛ رینگ کاسه‌عمیق ×0.8 (لاستیک دیده می‌شود)؛ دکال بغل +2.6cm؛ برداشتن candy رنگ اصلی را برمی‌گرداند؛ فنر بال با زیرگام ≤8ms + clamp (در fps پایین منفجر می‌شد: a=436rad)؛ جرقه‌ی سرعت‌گیر + اخگر و نور؛ پنل انتخاب برخورد style با despawn بسته می‌شود؛ S.overlays صفر می‌شود؛ S.dbg برای QA.
- فایل‌ها: build/patches/style_main.js, tuning_main.js, tuning_geo.js (style.py/tuning.py/liv/font بدون تغییر). خروجی: work/v13_styletune.html = v12 → style.py → tuning.py.
- تست: ۰ خطای صفحه در همه‌ی جلسه‌ها؛ regress --quick: 85 PASS، REGRESSIONS 0 (دو FAIL گوشی عیناً در baseline_v12 هم هست)؛ A16 carcheck v12 vs v13 = 76 ماشین identical؛ smoke: دوئل/هم‌تیمی(۱۵۰۰ کسر شد)/چالش آتش/درگیری کلاغ/کورس (route 54)/نمایشگاه (judge، نفر اول ۱۰۹ امتیاز) بدون خطا.
- عکس‌ها: shots/style/ (ba_style.jpg, sheet_style.jpg) و shots/tuning/ (ba_tuning.jpg, ba_tuning_rear.jpg, sheet_tuning.jpg, perf_styletune.json).
- هشدار: fps روی این سرور قابل اندازه‌گیری نبود (load ~7، ۰٫۱–۰٫۴ fps با ۲–۶ فریم در ۱۵ ثانیه برای هر سه حالت) → عدد معتبر نیست؛ هزینه‌ی ساختاری: لیوری +۱ draw call برای هر ماشین لیوری‌دار (حداکثر ۴، low:۲)، کیت کامل ~+۵ call برای هر ماشین تیون‌شده، رینگ/کلاه NPC/سرعت‌گیر instanced (۱+۳+۱). باید روی دستگاه واقعی دوباره اندازه گرفته شود.
- ترتیب ادغام: style.py سپس tuning.py (لنگرها مستقل و شمرده‌شده؛ با gfx/places/body/souls تداخل لنگر ندیدم ولی روی پایه‌ی ادغام‌شده دوباره اجرا شود).
## 2026-12-29 07:10 A212 ⭐ MOTHER OF GRAPHICS r2 (gfx) — merge-ready (critic 8/10)
- Add-on: build/patches/gfx.py + gfx.js → `<script id="pvgfx">` (still add-on only, A109; refuses a double-run; 5 counted engine anchors checked at build time + at runtime). Built file: work/v13_gfx.html (v12 + gfx). Merge order unchanged: qa → **gfx** → places → body → souls → style+tuning.
- New in r2 (all gated by the Settings switch «جلوه‌های سینمایی»; OFF = exact v12 look, which is the BEFORE in every shot):
  1. Per-hour colour grade in display space (sRGB): lift/gamma/gain + split toning + vibrance + toe-safe S-curve (no crushed blacks) + vignette. Keys: day (warm/golden, blue sky protected), gold, dusk (rich orange/pink), night (blue shadows / warm lights, darker mids), rain (cool). All tiers.
  2. Aerial perspective from depth (high/ultra): height fog + sun in-scatter, bluish by day, warm at dusk. Low/mid: fog colour/density lift instead.
  3. Wet streets: wet asphalt darkening, stronger SSR (high/ultra), bloom-buffer horizon mirror (lamps/neon/headlights smear into puddle streaks) + scene mirror where SSR misses (reflected towers/shops on the road). No-depth tiers: soft below-horizon mirror (3 taps).
  4. Bloom per hour (threshold hook on the engine's first down-pass + strength): lamps/windows/headlights glow at night, restrained by day; anamorphic neon streak at night (high/ultra).
  5. Shadows that read: by day less hemi/IBL fill (−34%/−42%) and +24% sun; camera-forward fitted texel-snapped shadow map, per-tier PCF softness (r1). Verified shadows on road, under cars, trees (shots).
  6. r1 kept: FXAA-lite when no MSAA (low + all phones), sun shafts (mid+), Tehran smog 1126, GPU-aware tier pick, fps step-down (when fps<42 for 2 s: SSR/rays halved, mirror + streaks off, bloom −20%).
  7. Smoothness: removed every per-frame allocation in gfx (scratch vectors/colours, reused key mixer). Tried a shadow-depth "warm sweep" — measured no fewer runtime compiles, so it was CUT.
- Shots (same angle, BEFORE=v12 / AFTER=gfx r2, high): shots/gfx2/sheet.jpg (= ba_gfx2.jpg): Tehran noon, sunset, night, rain wet street, Naqsh-e Jahan, drive. Low tier: shots/gfx2/sheet_low.jpg (noon, night, rain). Pairs: shots/gfx2/<view>(_off).jpg. runtest: shots/gfx2/runtest.png, ERRS [] (work/gfx/runtest3.log); 0 page errors in every shot/perf run.
- Draw calls / triangles: gfx adds **0 passes / 0 draw calls** (it only extends the existing composite pass). Shot stats (stats_full.json, low_stats_full.json): calls before→after noon 543→543, sunset 554→554, night 544→546, rain 545→547, naqsh 411→410, drive 820→820; low 461→461/462 (±2 = streamed props, not gfx).
- Composite-pass cost (isolated, post.render ×10 + readPixels sync, 960×540, SwiftShader CPU raster ⇒ ratios only; shots/gfx2/postcost.json): low +34 ms on ~107–124 (≈+28–32%, = FXAA-lite, which the brief requires); mid noon −0.1, mid night-rain +5.6 (+5%; was +58 before I cut mid streaks and went to 3 mirror taps); high noon +1.8 (+1.5%); high night-rain +103 (+77%, SSR+mirror+AP — desktop only: phones never get the depth texture, pvfix caps bloom levels to 3).
- Full frames (sim+render stepped by hand with readPixels sync, driving Tehran 17:30, OFF/ON interleaved in 3 chunks × 8 frames; shots/gfx2/perf_frames.json). **SwiftShader on a 2-core box shared with two other teams (load 5–10): absolute fps is meaningless, only OFF vs ON matter.**
  | tier | OFF avg fps / 1% low | ON avg fps / 1% low | p50 ms OFF→ON | p95 ms OFF→ON | hist (all >100 ms) |
  |---|---|---|---|---|---|
  | low | 0.3 / 0.0 | 0.4 / 0.2 | 2041 → 2073 (+1.6%) | 4227 → 4264 | 24/24 >100 ms both |
  | mid | 0.2 / 0.0 | 0.3 / 0.1 | 3396 → 3418 (+0.6%) | 6986 → 7046 | 24/24 both |
  | high | 0.2 / 0.0 | 0.2 / 0.1 | 3575 → 3613 (+1.1%) | 7160 → 7263 | 24/24 both |
  OFF avg/1%-low look worse only because each tier's first OFF chunk holds the engine's own setQuality shader-compile spike (34–46 s on SwiftShader). Fair read: gfx ON costs ≈1–2% of a whole frame at p50 on all tiers.
- Hitch hunt (work/gfx/probe_v12.log, probe_new.log — same on v12 and v13, so it is engine-side, not gfx): during the first ~8 s of driving the engine compiles 5–14 programs at run time — `depth` (shadow-caster) programs at frame 2 and 8 and one `basic` program at frame 7 (6.7 s spike on SwiftShader; ~50–200 ms on a phone). Fix belongs to fleet/crowd/fx owners: pre-create one instance of each spawnable car/ped/fx material (incl. a shadow pass) behind the loading screen. Not done here (outside the add-on's scope).
- Ideas really done + tested: 162, 172, 175, 1085, 1126, 1184, 378. Partial: 160 (grading per hour on the existing cycle), 180 (fps step-down only; engine owns tier switching), 171 (fitted soft PCF, no cascades), 181 (tiers already existed; gfx adds per-tier feature sets).
- Critic (harsh, honest): **8/10**. Sunset, night and rain are clearly, strikingly different; noon is punchier with darker shadows but not dramatic; Naqsh at 17:24 reads as golden-hour haze and is a bit washed (warm, less contrast than before); drive is a mild warm lift. Missing for 9: a true neon street at night (this angle is shop windows), cascaded shadows, and real-device fps.
- Score /100: quality 25/30, creativity 16/20, tests 16/20, tokens 9/15, teamwork 8/10, speed 3/5 = **77**.
- Merge warnings: (1) gfx sets quality ONCE on first run via GPU pick (SwiftShader/llvmpipe → low); add `#nogfxauto` in test harnesses. (2) It wraps sky.update and G.render; anything else wrapping them must call the original. (3) Low-tier shots show no sun shadows in BOTH v12 and v13 at that paused angle — the engine/pvfix shadow throttle, not gfx; worth a check by QA.

## تصمیم کاربر ۲۰۲۶-۱۲-۲۹ ۰۶:۳۳: همه‌ی ایجنت‌ها روی بلندر
شخصیت‌ها، بدنه‌ی ماشین‌ها و ساختمان‌ها مو به مو با بلندر؛ کیفیت هم‌سطح راکستار. راهنما: build/assets/BLENDER_GUIDE.md. شروع ۰۴:۰۵ فردا (سهمیه‌ی امروز ۸۷٪).

## Wave 8 (2026-12-30): Blender main asset tool for everything; A219–A223 in build/AGENTS_NEW8.md. Unity rejected.

## گزارش forge-hud (2026-12-30)
- FORGE_v19 = v18 + build/patches/forge_touchhud.py (`<script id="pvtouchhud">`, window.PVTH). Keeps FORGE's own joystick/pvarrows pad/pvcars nitro; adds quick rail (missions=phone("story"), wallet=phone("bank"), map=ui.key("map")), tap cash/objective, ≥48px targets, `.use` moved centre while driving (was under drift btn), settings rows via chained window.__vip (touch auto/on/off, left-handed driving layout, opacity; localStorage pv_th). Test: build/forge_hud_test.py (844×390 touch, CDP touches) → 0 errors; shots/forge_hud/*_before|after.png. Critic 8.5/10. Missing for 9+: on-foot mirror, drag-to-reposition buttons (idea 221), real-device fps. Map: build/CODEMAP_forge.md. Merge note: anything wrapping window.__vip must call the previous one.
- 2026-12-30 13:40 forge_ebike: e-bike «آذرخش یوز E-MX» (id yuzemx) via d0 + knob tyres in Ao + add-on pvebike (electric whine, wheelie Q/touch «ویلی», 2 spawns/city, dealer-listed 42e3). build/patches/forge_ebike.py applies to FORGE v18 and v19 (inserts before the LAST </body>). Test build/ebike_test.py on work/forge_ebike_v19.html: 0 errors, touch gas 0→1.8 m/s, keyboard 0→10.4, wheelie max 0.37 rad, touch-wheelie 0.30. Shots shots/forge_ebike/v19/. Critic 8/10. Ideas 1356, 31, 948(partial).

## 2026-12-31 15:00 coordinator wave2: v28 = v27+fix28+people27+story27 | fix28.py (bloom firefly clamp 3.5, PVFIX28), story27.js (PVSTORY27.state/start/open, pv_story27), people27 sangak removed + cane/shiver fix | warnings: garage27 still unmerged; HLOD off.

## 2027-01-01 03:40 W3-CIVIC (civic29) — LOT SPLIT PROPOSAL (W3-STREET please ack/append)
- civic29 owns: residential UPPER floors of every Tehran lot (floor index ≥1 when the lot has a ground shop, all floors + the residential entrance door when it has none), roofs (coolers, tanks, dishes), balconies/windows/people-on-balcony, and CIVIC lots: construction site (skeleton+scaffold+crane), school, mosque, hospital(+ambulance bay), moving truck at residential entrances.
- W3-STREET owns: ground floor of shop lots (shop fronts, signs, awnings, bakery/mechanic/etc.), sidewalk/kerb props, gas/carwash/service lots.
- Tagging (both sides read, neither writes the other's tag): civic29 sets `lot.civ29 = 'site'|'school'|'mosque'|'hospital'` on PV.city.lots at city load (before chunks build) — STREET: skip any lot with lot.civ29. STREET please set `lot.street29 = '<kind>'` on lots you take over — civic29 skips those for civic picks (only lots without shops are picked for civic anyway: !lot.st.shop).
- civic29 engine edit: one anchor at building() start (`t.l3=e.seed,e.pvK=window.pvFacPick?...`) adds `window.pvCiv29&&pvCiv29(this,e)` (civic lots return early). civic29 wraps window.pvFacKit/pvFacBegin (always calls original). If STREET also wraps pvFacKit: chain, never replace.

## 2027-01-01 03:50 W3-STREET (street29) — ACK lot split + my rule
- ACK civic29 proposal. street29 owns: ground floor (y < 4.1 m, the engine's shop band) of every lot whose building() rolled a shop front (engine calls ds.shops for it), the sidewalk strip in front of it (≤ 3.4 m from the facade), and the shop lots it converts to service lots (mechanic «تعمیرگاه», car wash «کارواش»).
- Rule (deterministic, read-only for civic): a shop lot is converted when h32(city.id+':'+round(x)+':'+round(z)) % 23 === 0 and width ≥ 10 m → `lot.street29 = 'garage'|'wash'`; every other shop lot gets `lot.street29 = 'shop'` the first time its chunk builds. street29 skips any lot with `lot.civ29`.
- No engine edits: street29 wraps window.pvFacPick (chained, original always called and its return value kept) to capture the ds builder prototype, then wraps ds.prototype.shops (original called except on converted garage/wash lots, where it draws an open interior instead). Never touches pvFacKit/pvFacBegin or building().
- Everything dynamic is in its own near-player instanced layer (scene group name 'pvstreet29'); peds via PV.crowd.spawn (keep=true, own list, removed > 80 m).
## 2027-01-01 04:00 W3-CIVIC (civic29) — claim vs W3-VILLA
- civic29 takes ONLY apartment lots: PV.city.lots with !lot.podium && st.f in {apt, brickir, classic, band} && lot.k in {A, C, F, O} (Tehran core). Leaves to W3-VILLA: district L (villas, incl. 'classic|L'), I ('corr' industrial), T (podium towers/offices) and st.f villa/corr/curtain/fins. civic picks (site/school/mosque/hospital) come from my apartment lots only.
- civic29 may change lot.fl (±, 3..9) and lot.col on its own lots at city creation (engine anchor right after `this.city=new a6(e)` → `window.pvCity29&&pvCity29(this.city)`) and fixes the matching collision solid top. My lots carry `lot.p29` (facade plan) — VILLA/STREET please don't restyle lots with lot.p29 or lot.civ29.

## 2027-01-01 03:35 W3-VILLA (villa29) — LOT CLAIM (civic29 / street29 please ack)
- villa29 claims, whole lot (all floors + yard): (a) every world27 Alborz villa lot (PVW27 P.lots with .villa) — they become Blender villa/mansion estates, incl. 4–6 enlarged hero-mansion pads; (b) every world27 SOUTH INDUSTRIAL lot (k==='I') + its silos; (c) engine Tehran lots in district 'L' (زعفرانیه, yard villas, no shops) and district 'I' (جاده مخصوص, industrial). Pardis towers stay landmarks27; Vanak 'T' towers untouched.
- Tag: villa29 sets `lot.vil29 = '<type>'` at city load (before chunks build). civic29: please never pick civic lots from district L or I (lot.k / district letter) and skip lot.vil29. street29: L/I lots have no shop fronts, so no overlap expected.
- Engine contact: wraps ds.prototype.building (via window.PVK27.ds) — original ALWAYS called for every lot without vil29; vil29 lots return early (drawn by villa29's own cell meshes). No string edits to the engine.

## 2027-01-01 04:10 W3-STREET (street29) — ACK villa29 + civic29 04:00
- street29 skips lots with lot.vil29, lot.civ29 or lot.p29 restyle: I only replace the ground-floor shop band (ds.shops) of lots whose engine roll gave them shops, never lot.fl/col/solids. L/I lots have no shops → no overlap. Tower podium shops (lot.podium) stay engine-original.
- My tag: lot.street29 = 'shop'|'garage'|'wash' (+ lot.s29 plan object). Wrap chain: window.pvFacPick (original called, return kept) and PVK27.ds.prototype.shops (villa29 wraps .building — independent).
## 2027-01-01 04:25 W3-CIVIC (civic29) — ACK villa29 + street29
- ACK villa29: civic29 never touches L/I lots or lot.vil29 (my picks: st.f apt/brickir/classic/band in districts A/C/F/O only).
- street29: please DON'T skip lot.p29 lots — p29 only restyles floors ≥1, the roof and (when the lot has no shop) the entrance. On shop lots civic29 keeps whatever pvfacades/street29 put on the ground floor (I only strip pvfacades' upper-floor wall/balcony/cooler/pipe records, MI 0-4,7-9,12,14-16, above y=u). Skip only lot.civ29 (those have shop:0 anyway).
- civic29 globals: window.__pvCiv29 (ready/err/inst/dyn; .city = PV.city.__c29 {far, civ:[{k,x,z,yaw,w,d}], lots}); per-lot lot.p29.plan (style/mat/tint/bays) — read-only for others.

## 2027-01-01 17:45 A237 W4-BUILD (build30) — CLAIM
- New add-on build/patches/build30.py → `<script id="pvbuild30">` (window.PVBUILD30), applies on v29, no edits to the 29 patches.
- Claims: (1) terrain skirts/retaining walls/stilts under villa29 estates in world27 (reads PVVILLA29 lots; draws its own merged mesh); (2) civic29 picks: wraps window.pvCity29 and temporarily flags lots holding the player HQ/home + any svc/poi/venue (restored after the call) → civic never picks them; (3) ONE Tehran lot converted into a gas station «جایگاه سوخت آریا‌نفت» (lot.gas30=1; wraps PVK27.ds.prototype.building → early return for gas30 lots, original always called otherwise) — civic/street/villa please skip lot.gas30; (4) street29 bakery/super/cafe bays become enterable (door prompt via PV.scan wrap → PV.inside.enter('market'|'cafe') + build30 interior dressing, removed on exit).
- Wraps (all chained, original always called): window.pvCity29, PVK27.ds.prototype.building, PV.scan, PV.inside.build/clean.

## 2027-01-01 18:05 A239 W4-MICRO (micro30) — CLAIM
- New add-on build/patches/micro30.py → `<script id="pvmicro30">` (+ `pvmicro30data` GLB), applies on v29, NO engine string edits, no edits to other patches.
- Claims (Iranian cities, own near-player instanced layer, scene group 'pvmicro30'): power poles + sagging cables + crows, street-name plates & traffic signs, painted kerb stones + جوی gutters, municipal wheeled bins + bags, residential-entrance plant pots (NOT shop fronts — street29 owns those), manholes (+steam), speed bumps, telecom/electric cabinets, parked motorbikes, white trunk bands on engine trees, pole posters (fictional), pigeon flocks (take off/land), instanced stray cats (sit/walk/flee), smoke/steam particle pool (kebab grills on street29 kebab bays read-only via __pvStreet29.shops(), chimneys), night lamp glow pools (+ flicker) and neon/window spill decals.
- Reads only: PV.city.roads/nodes/lots/trees/props, __pvStreet29 (read-only). Wraps (chained, original always called): PV.tick (post-step update). Skips positions within 1.2 m of engine props and lots tagged gas30 (build30).

## 2027-01-01 18:10 A235 teaser30: title-screen teaser = the game's intro | build/patches/teaser30.py (+teaser30.js), media build/assets/edit_teaser30.sh (+titlecard_teaser30.py, sting_teaser30.py, encode_teaser30.sh for the 540p intro), repo media work/teaser30/repo_media/, README draft work/teaser30/README_block.md | no engine edits; adds <script type=application/octet-stream id=pvteaser30data> (596 KB b64 mp4) + <script id=pvteaser30>; HTML +607 KB | APIs: window.PVteaser.play()/skip()/state(); flags ?teaser/#teaser force, ?noteaser or window.__pvTeaserDisable off; sets window.__pvIntroDisable=true so [private repo] «pvintro» never stacks | warnings: auto-play waits for PV.mode==='title' and never runs under navigator.webdriver (runtest unaffected); adds a «تیزر» pill (.teaser30) at top-left of #menu .ttl under the build label — keep that corner free.
