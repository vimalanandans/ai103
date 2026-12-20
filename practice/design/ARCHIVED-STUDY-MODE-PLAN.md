# Archived: AI-103 Study Mode implementation plan

> **Status: completed.** This document records the original implementation scope. For current behavior and operating instructions, use the [Practice guide](../README.md) and the [Study Mode guide](../README.md#study-guide).

## Learner experience

Add a Study tab to the local practice app. Use its existing forest header, paper background, typography, and visible keyboard focus. Organize the guide around Start Here, Foundry Foundations, all five exam domains, SDK deep dive, and Exam Tips & Caveats. Map all 18 course lessons to study sections.

Provide local search, stable section links, a section sidebar, a heading outline, and previous and next links. Show a collapsible section list on narrow screens. Add a direct path from a topic to the matching practice setup. Switching modes preserves the active question and saved choices. Timed sessions follow their existing timing rules.

Show a Continue reading link, bookmarks, reversible completion, and completed lesson counts by domain. Save reading state locally across refresh and restart. Practice scores and weak area recommendations use practice outcomes.

## Content and architecture

Author original notes from course lessons and demos. Include decisions, compact examples or diagrams, caveats, retrieval prompts, and links to sources and practice. Use the [study notes site](https://marcogrimaldi29.com/ai-103-study-notes/) and [source repository](https://github.com/marcogrimaldi29/ai-103-study-notes) for organization. Verify current claims with [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103).

Use a single content registry with stable IDs, order, and lesson mappings. Store reading state in the existing SQLite database with a migration. Record reading progress actions in the existing diagnostics.

## Delivery and acceptance

1. Review, commit, and push this plan.
2. Add the Study interface and all course sections. Verify coverage, reading navigation, search, and keyboard access.
3. Connect reading progress and lesson practice. Verify migration, resume after restart, bookmarks, and completion. In the browser, verify switching modes, shortcut answers, hints, fixed button positions, and skipped and saved answers.
4. Commit verified milestones, then tag and push the browser tested release.

The approved scope is recorded in the [Study Mode implementation brief](https://chatgpt.com/space/page_ab754c25c7788191b8421f8c0bd7acbc).
