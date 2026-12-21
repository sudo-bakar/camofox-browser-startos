# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

**Start every task at the recipe index** — `../start-technologies/projects/start-sdk/docs/src/recipes.md`
(or <https://docs.start9.com/packaging/recipes.html>). It maps an intent ("prompt the user to create
admin credentials", "expose a web UI") to the constructs, the reference pages, and a named production
package to copy. Find the recipe before you read this package's neighbours: a package you reach by
grepping may be non-conformant, and the recipe outranks it.

Freshly scaffolded? Work the
[New Package Checklist](../start-technologies/projects/start-sdk/docs/src/new-package-checklist.md)
(or <https://docs.start9.com/packaging/new-package-checklist.html>) from top to bottom. It is a
guide page, not a file in this repo — read it, don't copy it in.

Keep `README.md` (technical reference for an AI support or administering agent) and
`instructions.md` (end-user docs) in sync with your changes.

**Bugs and feature requests are GitHub issues on this repo** — file them as you find them.
Don't record work in the repo instead: no `TODO.md`, no `NOTES.md`, no `PLAN.md`. What you
verified, tried, and decided belongs in the commit message and the PR body.

## This repo

- Single-daemon wrapper around the upstream `ghcr.io/jo-inc/camofox-browser` image; the Camoufox engine binary is baked into that image — nothing to build. The published image is built from upstream's `Dockerfile.ci`, not the default `Dockerfile` its release notes may describe — `Dockerfile.ci` runs as root with the browser at `/root/.cache/camoufox` and data at `/root/.camofox`.
- The access key design: generated on install by `startos/init/seedAccessKey.ts` (and re-seeded there whenever missing), read reactively in both `startos/main.ts` (`CAMOFOX_ACCESS_KEY`) and `startos/interfaces.ts` (`proxy.auth` bearer gate). Rotating the key restarts the daemon and re-keys the proxy edge on their `.const()` deps — do not change one read to `.once()` without the other. The seed's own read is deliberately `.once()` (non-reactive) so rotation does not re-run init.
- Mountpoints in `main.ts` assume the image runs as root with `~` = `/root`; re-verify (`whoami`, `$HOME`, `~/.camofox` layout) on every upstream bump — see `UPDATING.md`.

