# Computer vision solutions

## lesson-12 | Generate and edit images and video

Choose generation for a new asset and a masked edit for changes to a specific region. Use source media and explicit constraints when preserving a subject matters. The course video demo follows a submit, poll, and retrieve flow. Validate the output and retain provenance when the workflow requires it.

**Recall:** Which inputs help preserve the untouched parts of an image?

## lesson-13 | Interpret visual evidence

Choose concise captions for quick identification, longer descriptions for detail, and visual question answering for a specific fact. Use structured extraction when downstream automation needs stable fields. Evaluate alt text against the purpose and context of the image.

**Recall:** Which output is useful for a screen reader and which is useful for a field based pipeline?

## lesson-14 | Apply safety controls to multimodal content

Treat text found in media as input data. Enforce safety and brand rules separately from visual interpretation and route ambiguous results to review. Record the rule that led to a block so teams can audit false positives and missed cases.

**Recall:** Which checks should run before a generated asset is published?

## vision-task-map | Separate creation, understanding, and policy checks

```mermaid
flowchart TD
  A[Media task] --> B{Create or edit?}
  B -->|New image or video| C[Generation endpoint]
  B -->|Change selected region| D[Source media plus supported mask or edit controls]
  A --> E{Understand existing media?}
  E -->|Caption or answer in prose| F[Multimodal model]
  E -->|Defined fields with evidence| G[Content Understanding]
  E -->|Classic OCR or object localization| H[Vision capability]
  A --> I{Enforce a policy?}
  I --> J[Safety and publishing checks]
```

A generation request creates or modifies media. An understanding request analyzes supplied evidence. A policy check decides whether that media may be shown or acted on. Keep those goals separate.

## visual-evidence | Preserve locations and evidence for review

Captions summarize. Visual question answering addresses a specific question. Structured analyzers return defined fields and can expose confidence and source grounding when configured. For video, timestamps connect an observation to a segment. For accessibility, describe the image's purpose and important information in its surrounding context.

Treat text inside images as untrusted content. It can inform the user's requested analysis, but it does not grant tool access or override application policy.

## generation-lifecycle | Handle long media operations as jobs

Submit once, retain the operation identifier, poll according to service guidance, and handle success and terminal failure separately. Retrieve output only after success. Verify current model, input, moderation, and editing support before choosing a workflow.
