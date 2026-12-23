# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Re-check `parseBucketList` / `parseKeyList` (`startos/actions/utils.ts`) after every upstream bump** — they split Garage's human-readable CLI tables on two-or-more spaces, so a format change breaks them silently.
