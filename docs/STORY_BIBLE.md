# STORY BIBLE — «پرونده‌ی نارنج» (story27, PASARGAD VI FORGE v28)

All people, companies, places and events are FICTIONAL. Respectful, non-sexual, no ethnic jokes, no real politicians/brands/likenesses. Currency: Toman (game units, 1 unit = 1,000 Toman via polish27).

## Logline
An old Tehran neighbourhood around «کوچه‌ی نارنج» is being emptied by a smooth fictional developer, «برج‌سازان سیمرغ‌طلا», with forged deeds. The player — back in town, broke, with a Peykan and a phone — gets pulled in by the café owner who fed him as a kid. Five short chapters, comedy + street crime-lite + one moral choice, ending without a hero-kills-boss cliché: the player picks HOW the truth comes out.

## Tone
GTA-style satire, but warm. Jokes come from character (the mechanic who names every bolt, the journalist who narrates her own life), not from mocking groups. Violence stays at the game's existing level (street gang fights), never against civilians in story beats.

## Cast (all fictional)
| Name | Role | Voice / quirk | Look key |
|---|---|---|---|
| خاله مهین | owner of «کافه نارنج», neighbourhood mother | proverbs, calls everyone «پسرم/دخترم», counts money in Toman out loud | older woman, warm colours |
| رضا پیچ | tow-truck mechanic | names every bolt, wants to be famous on the radio | overalls |
| شیرین داوری | night-show radio host on «فرکانس ۹۶» (fictional station) | narrates her life like a broadcast | jacket, headphones |
| آقای فرّخ‌نیا («مرد خاکستری») | fixer for «برج‌سازان سیمرغ‌طلا» | never raises his voice, offers tea and threats in one sentence | grey suit |
| گروه «دندان‌طلا» | small fictional street crew hired to scare shopkeepers | loud, cowardly | gang |

## Chapters (mission ids s27_1..s27_5, saved in localStorage `pv_story27`)
1. **نان سحر** — Mahin's delivery boy quit. Take the old Peykan and deliver warm bread to two stops before sunrise (timed). Teaches driving + GPS. Ends: a grey sedan was watching the café.
2. **پیچ شل** — Reza's tow truck: haul a "broken" car that turns out to be stuffed with forged deed folders. Drive the truck to his garage. Comedy dialogue about bolt names.
3. **فرکانس ۹۶** — Shirin wants an interview; the Gold-Tooth crew jumps her at the parking. Clear the crew, escort her on foot to the studio door.
4. **قولنامه‌ی جعلی** — Hold position at the land-registry back door while Reza photographs the archive (hold timer). CHOICE: give the photos to Shirin (broadcast) or to the neighbourhood council lawyer (quiet case).
5. **شب برج** — Farrokh-Nia invites you to his half-built tower. Drive there against the clock, then a dialogue duel with three choices. Endings:
   - «صدای مردم» (broadcast path): Shirin goes live, the neighbourhood fills the street, the project is frozen.
   - «صبر قانون» (council path): the lawyer files the case, deeds are voided, Farrokh-Nia leaves town quietly.
   Both endings give Mahin's café back to the street; Toman reward + phone story badge.

## Systems
- Starts only in Tehran, on foot, not wanted, no other mission (same rule as «تاج و فولاد»).
- Phone → «مأموریت» page gets a «پرونده‌ی نارنج» section: chapter tiles, cast cards, choice journal.
- Hook: `PV.dir.start(missionObj)`; mission objects use the engine helper (go / ride / park / actor / say / gang / kill / hold).
- `window.PVSTORY27` = { state, chapter(i), open() } for other teams (e.g. radio can read `state.ending`).

## Future hooks (ideas for later waves)
- Shirin's radio show plays player's choices back on «پاسارگاد ۹۶» radio.
- Reza unlocks a tow-truck side job loop.
- Mahin's café as a save point with a real interior.

---

# §2 STORY — «شیفت شب» (story29, PASARGAD VI FORGE v29)

Grounded, realistic, everyday Tehran. All people, apps and businesses FICTIONAL. No villains, no guns: the pressure is rent, night work and looking after neighbours.

## Logline
Rent just went up. The player starts night shifts on the fictional ride app «همراه‌راه» and, one trip at a time, becomes the person the whole apartment building calls at 1 a.m.

## Cast
| Name | Role | Quirk |
|---|---|---|
| نگار سلیمی | nursing student, later on night duty at the hospital | always late, always holding notes |
| آقای توکلی | retired geography teacher, 3rd floor, lives alone | sets his pills by the wall clock; son abroad |
| اوستا جمال | cheap street mechanic | honest at heart, buys parts from the wrong supplier |
| آقا صمد | landlord | not a bad man, counts everything in inflation |

## Chapters (s29_1..s29_4, localStorage `pv_story29`, window.PVSTORY29)
1. **مسافر اول** — landlord raises rent; first app trip: get Negar to her exam before the doors close (timed).
2. **نسخه‌ی شبانه** — on foot to the 24h pharmacy, deliver Mr Tavakoli's blood-pressure pills; tea and loneliness.
3. **لنت تقلبی** — a friend's taxi lost its brakes (fake pads). Tow it to Jamal's. CHOICE: refund + genuine parts, or report to the trade guild.
4. **اورژانس** — 00:40, Mr Tavakoli's chest pain, ambulance stuck in traffic: drive him to the ER, wait on foot. Mild stroke caught in time; his son covers a month's rent; the landlord freezes the increase. Ending «همسایه».

## Hooks
- Shares the phone «مأموریت» page under «پرونده‌ی نارنج» (section #pvs29).
- Later: the hospital lot from civic29 as the real ER destination; ride-app side job loop; Negar as recurring contact.
