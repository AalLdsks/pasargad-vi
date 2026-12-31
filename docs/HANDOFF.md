# HANDOFF — PASARGAD VI FORGE (project 0a54cb24)
Latest healthy build: files/PASARGAD_VI_FORGE_v27.html (2026-12-31). Base for v28 = v27 (or rebuild: build/merge.py v26 OUT polish27 landmarks27 world27 scout_streettalk).
Rules: build/PREAMBLE.md. Tracker: build/checklist.csv. Log: build/PROGRESS.md, build/BOARD.md. Old docs: build/docs_archive/.
Test: python3 build/runtest.py <abs html> <png> [ms] --drive --eval=JS ; python3 build/gate_views.py <html> <prefix> <evalJS|-> x,z,yaw ...
Push: python3 build/pwa_inject.py files/vNN.html repo/index.html (keeps the user's PWA), README "All rights reserved", docs/ = HANDOFF/PROGRESS/checklist/BOARD/SCOUT_FINDINGS.
Open: garage27 redesign, people27 retest, story27, landmarks LOD budget, polish27 HLOD grey-screen bug.
