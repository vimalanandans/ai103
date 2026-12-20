# AI-103 assessment review

Reviewed on December 20, 2026 against the [Microsoft Learn AI-103 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103), the current course lesson sources, and relevant product documentation. The review covers all 218 items, including the 84 legacy retrieval pilot items and 134 current course items.

## Review method

For each item, identify the skill and the deciding requirement. Check that the keyed answer satisfies it, that each distractor fails a stated constraint, and that a learner can understand the distinction from the stem and explanation. Use credible alternatives from the same decision layer. Compare options for length, specificity, grammar, and redundant distractors. Check that the hint prompts reasoning and that scored forms contain no hints.

| Level | Editorial criterion |
| --- | --- |
| Foundation | Recognize a capability, input, output, or single concept in a clear context. |
| Applied | Select an implementation or evaluation method using the requirements of a concrete case. |
| Challenge | Resolve a tradeoff or diagnose a failure using multiple constraints or evidence across stages. |

The four current scored forms each have 6 foundation, 8 applied, and 6 challenge items, all 18 lessons, and the same 5/7/3/3/2 domain allocation. Each lesson still has one practice question at each level. The legacy pilot covers search and grounding as a set of drills and historical assessments. The current course forms provide the five-domain coverage.

## Alignment and evidence

| AI-103 domain | Course lessons and representative tested decisions | Reference used to check technical behavior |
| --- | --- | --- |
| Plan and manage an Azure AI solution | 01–05. Model and service fit, deployment routing and processing geography, capacity and monitoring, workload identity, approval, and representative safety evaluations | [Foundry architecture](https://learn.microsoft.com/en-us/azure/foundry/concepts/architecture), [deployment types](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/deployment-types) |
| Implement generative AI and agentic solutions | 06–11. Project and deployment configuration, schema validation, optimization, RAG, tracing, tool calls, state, and orchestration | [Foundry evaluation](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview), [agent evaluators](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/agent-evaluators) |
| Implement computer vision solutions | 12–14. Reference-based generation and edits, async video jobs, visual and temporal evidence, accessible descriptions, and publication controls | [Image generation and editing](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/dall-e), [video operations](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/video-generation), [Content Understanding](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview) |
| Implement text analysis solutions | 15–16. Sentiment by feature, PII, translation, structured output, and speech recognition, synthesis, and evaluation | [Sentiment and opinion mining](https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/overview), [PII detection](https://learn.microsoft.com/en-us/azure/ai-services/language-service/personally-identifiable-information/overview), [Speech translation](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-translation) |
| Implement information extraction solutions | 17–18. Lexical and vector retrieval, candidate reranking, OCR, index projections, and evidence for extracted fields | [Hybrid search ranking](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking), [semantic ranking](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview), [document analysis](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/overview) |

The review checks domain and lesson alignment. Individual short forms sample the objectives. Difficulty labels are editorial and have no learner calibration data. Use the local target to track independent practice, and use Microsoft's assessment and score reports for its exam format and scaled scoring. [Microsoft exam scoring](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports)

## Results

- Revised choices in all 218 questions, with 39 stem edits, 30 explanation edits, 17 hint edits, and 60 difficulty label corrections. The dialect item now distinguishes evaluation by dialect from a pooled score and asks about false positives on labeled safe requests.
- With word counts split on spaces, the correct option was strictly longer than all three distractors in 70 items before review and 20 afterward. The average correct option went from 1.46 words longer than the average distractor to 0.19 words shorter. These are editorial diagnostics. Also inspect unusually short keys, repeated wording, and whether each distractor is plausible for the scenario.
- Verified all shuffled keys against the corresponding reviewed answer text in SQLite, along with the assessment form coverage, question identity, and existing regression suite. Content versions advance to course v4 and legacy v3. Question IDs, families, and form membership are retained so refreshed wording cannot be counted as an unseen exam scenario. Existing attempts use their saved question snapshots.
