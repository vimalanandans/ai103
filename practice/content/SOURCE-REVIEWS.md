# External source reviews

Review public study resources in order. Keep the review independent of question content so future maintainers can see what influenced the learning design.

## SaveMyCert AI-103 guide and supplied cheat sheet

- Source: [SaveMyCert AI-103 Study Guide](https://github.com/savemycert/ai-103-study-guide) and [supplied cheat sheet](../../lessons-source-3/Free%20AI-103%20cheat%20sheet%20%26%20exam%20topics.md).
- Reviewed: 2026-12-19.
- Absorb: add a short “how this objective is tested” note to each lesson's question set. Emphasize the requirement that decides the answer, the common symptom-to-diagnosis path, and when the exam expects two independently necessary actions. Use scenarios and small code or configuration fragments where that matches the lesson. Keep this as instructor guidance and question-authoring context.
- Already present: objective mapping, difficulty levels, scenario-based distractors, and rationales already exist in the reviewed bank. Preserve those structures.
- Do not absorb: the source’s dated product/API names, deployment details, thresholds, retirement dates, quota mechanics, or asserted exam format without independently confirming them against current Microsoft sources and this repository's supported lesson versions. The supplied sheet is a secondary summary and contains claims beyond the current lesson code. Avoid presenting the third-party percentages as official point weights.
- Content change: the authoring skill and question-bank guide now require exam-pattern prompts to be checked and documented per source. No third-party service facts or question wording were copied into scored items.
- License and attribution: the GitHub search summary states CC BY 4.0 and requests SaveMyCert credit for adaptations. This change adopts the general study-note organization and does not adapt its prose or questions. Retain attribution if material is later adapted. Confirm the upstream LICENSE file before copying any material.

## Pratip Bagchi AI-103 study guide

- Source: [AI-103 Study Guide repository](https://github.com/pratip-bagchi/ai-103-study-guide), especially its README and five domain chapters.
- Reviewed: 2026-12-19.
- Absorb: a suggested learner review order that gives early depth to the two largest domains, followed by modality and extraction topics, then a second pass over cross-domain constraints. Add an authoring check that scenarios test realistic trade-offs across Responsible AI, security, cost, performance, monitoring, and operational fit, and ask when a simpler workflow or dedicated service is the better choice.
- Already present: the course has 18 lessons mapped to the five official domains, scenario questions, objective tagging, and balanced forms; preserve these and do not let the study order skew scored forms.
- Do not absorb: named model recommendations, SDK version claims, current service limits, feature availability, or other implementation facts from this guide without checking current Microsoft documentation. Do not copy chapter prose, diagrams, or question wording.
- Content change: added the suggested review sequence to the practice content guide and cross-domain scenario guidance to the course-authoring skill.
- License and attribution: the repository has a LICENSE file, but the rendered view did not expose its terms. No text, code, diagrams, or questions were copied; check the license before adapting any material.

## SaveMyCert “Free AI-103 cheat sheet & exam topics” (local clipping)

- Source: [local supplied clipping](../../lessons-source-3/Free%20AI-103%20cheat%20sheet%20%26%20exam%20topics.md), which identifies the SaveMyCert cheat sheet as its source.
- Reviewed: 2026-12-19.
- Absorb: no additional course-content change beyond the SaveMyCert review above. Its compact per-topic “How the exam tests this” prompt confirms the already adopted authoring pattern: scenarios should surface the deciding constraint, the likely misconception, and whether multiple independently required actions must be selected.
- Already present: the course maps all 18 lessons to the five domains, has practice by lesson and difficulty, and tracks answer outcomes for targeted retrieval. Keep the practice bank and scored forms reviewed separately.
- Do not absorb: the clipping's detailed product settings, limits, thresholds, command parameters, exact percentages, feature availability, or sample assertions as course facts. Verify each against current Microsoft docs and the course's demonstrated versions first. Do not transfer its questions into the bank.
- Content change: no new service facts or questions were added from this duplicate-publisher source; this entry documents the comparison and confirms the existing authoring guidance applies.
- Attribution: retain the publisher/source attribution in the clipping. Do not reproduce its prose or question wording without checking the source's reuse terms.

## Rahul Mahadik AI-103 certification study guide

- Source: [AI-103 Certification Study Guide](https://github.com/rahulmahadik/ai-103-certification-study-guide).
- Reviewed: 2026-12-19.
- Absorb: require direct official Microsoft links for change-sensitive technical claims and pair study sections with hands-on labs that produce a visible result and can be rebuilt or dry-run from a clean setup. Keep recalled exam questions, dumps, and unofficial reports of exam content out of the course.
- Already present: lessons already link to runnable demos and runbooks. This review strengthens the authoring and upkeep process without changing the course's lesson structure.
- Do not absorb: the guide's precise model/service/API facts, exam rules or weights, or its explanatory prose. Verify course claims against the current Microsoft source and the course's supported version before use.
- Content change: added source-link and lab-rebuild requirements to the course-authoring skill. No third-party facts or question wording were copied.
- License and attribution: the repository states its writing is CC BY 4.0. No licensed text was adapted; if future changes adapt it, credit the author and link this source.

## Marco Grimaldi AI-103 study notes (preferred organization and UX reference)

- Source: [AI-103 Study Notes](https://github.com/marcogrimaldi29/ai-103-study-notes).
- Reviewed: 2026-12-19.
- Absorb: organize learning from prerequisites to domain/lesson notes; use small decision tables, diagrams, code examples, version caveats, and concise review summaries where they clarify a lesson. For long reading pages, use a visible section outline and consistent page navigation. Preserve keyboard focus, semantic landmarks, reduced motion, and print readability.
- Already present: the 18-lesson index and focused question workflow provide the course hierarchy and fast practice route. Keep the existing fixed answer controls and navigation behavior consistent while improving surrounding lesson content.
- Do not absorb: copied prose, diagrams, branding, page layouts, or product/API assertions without independent official verification. Treat every external guide as a study aid, not as technical authority.
- Content change: added hierarchy and section-writing guidance to the course-authoring skill, plus reading-page navigation and accessibility guidance to the learning-UX skill.
- Attribution: this review uses the repository as a design reference; no text, image, diagrams, components, or code were copied. Check its reuse terms before adapting any assets or implementation.

## Marco Grimaldi AI-103 Study Notes page review

**Source:** [Study Notes site](https://marcogrimaldi29.com/ai-103-study-notes/) and the [source page collection](https://github.com/marcogrimaldi29/ai-103-study-notes/tree/main/src/pages). Pages reviewed in order: Foundry Foundations, Plan and manage, Generative AI and agentic solutions, Computer vision, Text and speech, Information extraction, SDK deep dive, and Exam tips and caveats. Source formats include page and section registries, Markdown-like content, diagrams, tables, and code examples.

**Absorbed into local Study Mode:** task routing diagrams, deployment decision sequence, offline versus online RAG flow, tool execution boundary, evaluation dimensions, visual task routing, speech workflow, search-stage diagnostics, and a repeatable scenario reading method. Rewrote these as original Mermaid, tables, summaries, and decision prompts across the existing local guide pages. Added service comparisons and troubleshooting checkpoints where they map to the 18 local lessons.

**Checked against Microsoft documentation:** objective coverage and weights were checked against the official AI-103 guide. Current Foundry Responses endpoint and evaluation boundaries, semantic reranking and vector filters, Content Understanding extraction and confidence/source grounding, and deployment geography were checked against current product pages. See the study sections for direct links to Microsoft Learn.

**Not carried over as stable fact:** specific exam duration, region or deployment availability, role-name prescriptions, precise quota behavior, preview and GA status, retirement dates, model names, and SDK package versions. These can change by API and product surface. Keep the conceptual distinctions, but verify current details in Microsoft Learn and the owning lesson's locked runnable example. The local SDK section intentionally points learners to current lesson imports instead of copying an unverified version-specific example.

**Compatibility note:** Existing course question IDs and families remain unchanged. Added sections use stable IDs and do not alter lesson-to-practice mappings.
