# Decymber main website

Migrated from Changxingau/changxing on 2026-12-04.

Source lives in `_source/`; published files live at the repository root for the existing GitHub Pages configuration. `_source` and this README are excluded from the Jekyll publication. The custom domain remains `decymber.com`; existing DNS and Google mail records are unchanged.

Build: `cd _source && npm ci && npm run build -- --outDir ../_build`; copy the generated `_build` files to the repository root, removing obsolete generated assets, then review and commit both source and build output. Remove `_build` before committing. Do not add `.nojekyll`: the existing Pages build must exclude `_source` from publication.

The prior blockchain site is preserved at branch `archive/blockchain-site-20261204` and commit `547ac995d0400e5d66461346101e6b03eb9a34ba`. Roll back by restoring that tree in a new commit.
