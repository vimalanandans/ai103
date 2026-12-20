# Text analysis solutions

## lesson-15 | Analyze and translate text

Use language analysis for defined outputs such as entities or sentiment, a model with a validated schema for a tailored summary, and a translation service when translation is the main requirement. Review uncertain fields and define how missing values appear downstream.

**Recall:** How would you check that a compliance summary preserves decisive source facts?

## lesson-16 | Design a speech workflow

Separate speech recognition, text processing, and speech synthesis when you need independent control and observability. Evaluate speech workflows with representative accents and background noise. Compare end to end latency and recognition quality for interactive experiences.

**Recall:** How would you find whether a wrong spoken reply began with transcription or with the response model?

## language-choice | Match the text task to the result

| Need | Evaluate |
| --- | --- |
| Detect sentiment in feedback | Sentiment on representative labeled text |
| Connect opinions to product attributes | Aspect or opinion level output |
| Find sensitive identifiers | PII entity detection and redaction |
| Translate documents with fixed terminology | Translator configuration, glossary support, and reviewed examples |
| Summarize with a custom structure | A model with a validated output contract |
| Convert speech to text | Recognition against reference transcripts |
| Speak translated or generated text | Speech synthesis with the target locale and voice |

Sentiment measures tone. Safety checks policy risk. PII detects sensitive entities. These outputs answer different questions.

## speech-flow | Trace audio through the requested interaction

```mermaid
flowchart LR
  A[Audio input] --> B{Task}
  B -->|Need words for text workflow| C[Speech recognition]
  C --> D[Text reasoning or translation]
  D --> E{Spoken response required?}
  E -->|Yes| F[Text to speech in target locale]
  B -->|Need acoustic evidence| G[Audio capable analysis]
  B -->|Live interpreted conversation| H[Speech translation]
```

Keep the original audio when later review depends on acoustic cues. Evaluate recognition by labeled recording conditions such as speaker group, noise, and vocabulary. A transcript alone cannot verify pronunciation or vocal tone.
