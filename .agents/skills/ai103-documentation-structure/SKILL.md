---
name: ai103-documentation-structure
description: Organize or clean up AI-103 READMEs, lesson notes, runbooks, reference pages, and cross-document navigation.
---

## Document hierarchy

- Root `README.md` is the repository landing page. Keep the course map, top-level paths, major prerequisites, and links to owned guides. Move detailed procedures to their owner.
- `lessons/README.md` is the canonical lesson index and frozen 18-lesson map. Preserve official titles and exam-domain grouping.
- Each `lessons/NN-topic/README.md` teaches the lesson, declares objectives, explains its demos, gives setup and execution, says what the learner should observe, and links to troubleshooting and further reading.
- Keep a lesson's `Warner.AI-103.Lesson-NN-demo-runbook.md` focused on presenter narration and recorded demo steps. Do not repeat the full lesson tutorial there.
- `lessons-source-2/README.md` owns the optional episode crosswalk. Put episode-specific setup and code explanations beside that episode.
- `practice/README.md` owns local app setup, learner flows, data and retake behavior, and diagnostics. `practice/content/README.md` owns question schema and authoring workflow. `practice/content/SOURCE-REVIEWS.md` owns source-by-source adoption decisions. Keep each study topic in `practice/guide/` with stable section IDs.
- `infra/README.md` owns Azure provisioning requirements, commands, costs, cleanup, and resource lifecycle. Keep architecture and operational caveats with the infra they describe.
- `AGENTS.md` contains durable repository invariants and skill routing. Skills carry repeatable task procedures. Avoid copying entire skill instructions into every README.

## Editing a document set

1. Identify the reader and the first task the documents support. Read the neighboring index and owning instructions before changing structure.
2. Assign one canonical purpose to each document. Combine repeated material only when it serves the same reader task and lifecycle. Otherwise link the source of truth.
3. Order content so readers can act: purpose and prerequisites, expected result, steps, verification, troubleshooting or caveats, then related references. Adapt this order when the document type needs a different flow.
4. Use one heading level at a time and descriptive headings that work in a page outline. Use tables for decisions and lookups, code blocks for runnable commands, and diagrams for architecture or sequence. Label illustrative examples and version-sensitive behavior.
5. Keep technical claims next to direct primary sources. State applicability, observed version, or check date for details likely to change. Preserve attribution when adapting an external source and record what was adopted in the source review log.
6. Update incoming links and adjacent navigation when a heading, filename, or section ID changes. Keep stable IDs that learner bookmarks or application state depend on.
7. Validate edited Markdown links, anchors, code commands, indexes, and document ownership. Run only checks needed for the edited surface. Review the rendered hierarchy and ensure essential material is discoverable from the relevant entry page.

## Cleanup decisions

- Remove repetition by linking to a maintained canonical explanation, not by deleting unique warnings or lesson-specific evidence.
- Split a file when its audiences, update cycles, or executable context differ. Keep concise orientation with the parent and link to the detailed child.
- Consolidate only when a reader needs the pieces together and the merged owner can maintain them.
- Do not turn a learner guide into agent instructions, or a runbook into an architecture reference.
- If a structural change affects frozen course titles, product behavior, security boundaries, or public interfaces, retain the existing contract and document the issue for a deliberate decision.

Refer to `ai103-repository-organization` when files or directory ownership also need to move.
