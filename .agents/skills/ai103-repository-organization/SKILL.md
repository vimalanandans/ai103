---
name: ai103-repository-organization
description: Plan or perform AI-103 repository folder cleanup, file placement, duplicate detection, or structural moves while preserving lesson and app boundaries.
---

## Canonical boundaries

- Keep the 18 exam lessons in `lessons/NN-topic/`. Lesson titles and numbering are a public course structure. Do not renumber or rename a lesson to improve sorting.
- Keep optional episode mappings and source material in `lessons-source-2/`. Keep independent demos in `lesson-demo-apps/`.
- Keep the local assessment application together in `practice/`: `app.py` for HTTP entry and routing, `study.py` for persistence and assessment rules, `question_bank.py` for question loading and validation, `content/` for reviewed items and catalogs, `guide/` for learner study pages, and `web/` for presentation.
- Keep shared deployment templates and infrastructure guidance in `infra/`. Each lesson keeps its own runtime manifest, lockfile, environment example, and runnable setup.
- Put repository-wide learner entry points at the root. Put detailed run instructions beside the owned lesson, demo, application, or infrastructure.
- Treat ignored or generated folders as intentionally local until their owner, lifecycle, and references are understood. Never move databases, logs, caches, environments, credentials, or generated Azure output into tracked paths.

## Cleanup workflow

1. Inspect Git status, tracked paths, ignore rules, current links, and scripts that reference candidate paths. Separate tracked source from generated output.
2. Propose a destination based on ownership and execution boundary. Keep independent lesson environments and the local app isolated.
3. Search tracked text for exact path references, import paths, workflow inputs, and user-facing commands before moving files. Prefer fixing the narrow set of references to creating compatibility copies.
4. Detect duplicate content by meaning and ownership. Keep one canonical file and link to it where useful. Preserve source provenance and history when removing a duplicate.
5. Move one coherent group at a time. Avoid broad renames, opportunistic formatting, and unrelated cleanup.
6. Update navigation, links, imports, scripts, workflows, and the nearest owning README in the same change.
7. Verify links and the normal entry point for every affected boundary. For lesson changes, run that lesson's documented dry-run or validator. For `practice/`, use its locked check and unit suite. Check Git status for generated or private files before committing.

## Stop conditions

Keep paths intact when a move changes frozen course naming, lesson numbering, package or environment ownership, learner-facing commands, or data storage semantics. First document the conflict and map every reference. Ask for clarification only when the repository evidence cannot identify the intended canonical location.

Refer to `ai103-documentation-structure` when the work is primarily about what belongs in each document or how readers navigate it.
