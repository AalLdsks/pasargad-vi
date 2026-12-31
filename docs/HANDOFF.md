# HANDOFF — PASARGAD VI FORGE

> یادداشت: مسیرهای `files/`، `build/`، `work/`، `shots/` و `backups/` در این سند به فضای کار خصوصی ساخت اشاره دارند و در این مخزن نیستند. Paths like `build/…` refer to the private build workspace, not this repo.

Latest healthy build: files/PASARGAD_VI_FORGE_v28.html (2026-12-31) = v27 + fix28 + people27 + story27. Base for v29 = v28 (rebuild: build/merge.py v27 OUT build/patches/fix28.py people27.py story27.py; v27 = v26 + polish27 landmarks27 world27 scout_streettalk).
Rules: build/PREAMBLE.md. Tracker: build/checklist.csv. Log: build/PROGRESS.md, build/BOARD.md. Old docs: build/docs_archive/.
Test: python3 build/runtest.py <abs html> <png> [ms] --drive --eval=JS ; python3 build/gate_views.py <html> <prefix> <evalJS|-> x,z,yaw ...
Push: python3 build/pwa_inject.py files/vNN.html repo/index.html (keeps the user's PWA), README "All rights reserved", docs/ = HANDOFF/PROGRESS/checklist/BOARD/SCOUT_FINDINGS.
Open: garage27 redesign (same cabin on all cars; side=False build bug), polish27 HLOD grey-screen bug (disabled), story27 more polish (radio hook, cutscenes). Done in v28: halo fix, people27, story27, Milad budget verified OK.
Story: build/STORY_BIBLE.md. Tests: work/story27/st.py, work/people27/shots.py (needs PVEmpire: use v27_expose for before), work/landmarks27/tprobe.py.
