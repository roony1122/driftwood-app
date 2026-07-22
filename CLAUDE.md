# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Driftwood is a fictional, minimal project-management web app used only as a stand-in codebase for
screen-recording demos. It is not a real product — do not treat its data, API, or scope as
authoritative beyond what's in this repo.

## Commands

`npm run dev` and `npm test` are stubs (they just `echo`) — there is no real dev server or test
runner wired up yet. Don't expect build/lint/test tooling until it's added.

## Architecture

The entire app is three files:

- `src/App.jsx` — single React component. Fetches projects on mount and renders a list.
- `src/api/client.js` — stubbed API client (`fetchProjects`); returns hardcoded data, no real
  network calls.
- `src/utils/formatCurrency.js` — formats integer-cent amounts as display currency.

Convention: money is always passed around as **integer cents**, formatted for display only at
render time via `formatCurrency`.

Note: `formatCurrency.js` contains an intentionally seeded bug (floors instead of rounds, doesn't
handle negatives) — it exists on purpose as a demo target for `/code-review`. Don't "fix" it
unless the user is actually asking you to.

## Language

Prefer TypeScript over JavaScript in this repo. New files should be `.ts`/`.tsx`.
