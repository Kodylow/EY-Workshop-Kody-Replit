---
name: Headless screenshots in this workspace
description: How to take full-page screenshots for pixel-comparison work (clone verification)
---
- Playwright's bundled browser launcher is broken here; launch with `executable_path` pointing at the Nix chromium binary (find via `ls /nix/store/*chromium*/bin/chromium`) plus `--no-sandbox`.
- **Why:** default `p.chromium.launch()` fails in this container.
- **How to apply:** any full-page capture of local apps — go through the shared proxy `http://localhost:80/<path>`, never the service port.
- Images with `loading="lazy"` render blank in headless full-page captures; use eager loading (or scroll first) when screenshots must show them.
