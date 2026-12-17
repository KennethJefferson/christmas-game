# Christmas Game — entry point

This folder is one stand-alone solution. Everything that belongs to it lives inside this
folder: the code, the plan and decisions, memory, references, research, and every temp or
permanent script. Nothing of it belongs anywhere else, and nothing foreign belongs in here.
Move or copy the folder anywhere, open an agent session in it, and continue from this file.

All paths below are relative to this folder.

## Start of every session

1. Read `__workflows/route.md` (routing and settled decisions) and `__workflows/PLAN.md`
   (what is being built, how it is verified, open questions).
2. Read `__memory/` (one durable fact per file).
3. Check `git status` and `git log` here to see where the work stopped, then carry on.

## Where things go

- The deliverable, the solution's code and generated output: `__solutions/`. A solution may
  itself create further solutions; each one gets its own folder there.
- Routing, plan, specs and contracts: `__workflows/` (`route.md` is required).
- Temp scripts and files, one folder per agent harness: `__files.ccg/__temp/` (Claude Code),
  `__files.pi/__temp/` (Pi), `__files.opencode/__temp/` (OpenCode). Scripts that will be
  run again go in the matching `__permanent/` folder. Another harness creates
  `__files.<harness>/__temp` and `__permanent` the same way. Keep temp files: reusing one
  is cheaper than generating it again.
- Raw inputs and reference repositories: `__references/`. Findings distilled from them:
  `__research/`.
- Settled decisions: a dated bullet under "Decisions" in `__workflows/route.md`. Open
  questions: `__workflows/PLAN.md`.
- Cross-session facts, gotchas and preferences: one file per fact in `__memory/`. A harness
  may also keep its own memory outside this folder; whatever it keeps there is copied here
  as well, so the folder alone is enough to resume.
- Experiments and throwaway spikes: `__sandboxes/`. Run evidence: `__docs/runs/`.
- Tools built for this solution: `__tools/`.

## Rules

1. Never write this solution's files outside this folder, and never put another project's
   files in it.
2. Temp is disposable but kept; permanent is production.
3. Research is derived from references, never a copy of them.
4. Record decisions and durable facts in this folder as they settle, not at the end.

## With a crew

While this folder sits at `__solutions/<slug>/` of a FirstMate workbench, the workbench's
first mate runs the crew against this repository from the workbench root. Opened on its
own, an agent works here directly and follows this file.
