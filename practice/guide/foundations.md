# Foundry foundations

## solution-map | Trace a request through the system

Application → project and identity → model deployment or specialized service → optional retrieval or tool → response → evaluation and monitoring.

The deployment is what the application calls. The underlying model is a selection you evaluate for quality, supported input, latency, and cost. The project organizes related resources and access.

## select-pattern | Match the solution to the requirement

| Requirement | Start with |
| --- | --- |
| Extract fixed fields or sentiment | A specialized service or a schema based extraction flow |
| Answer from current private documents | Authorized retrieval plus a grounded response |
| Take an action after checking context | A constrained tool with authorization and approval where needed |
| Compare candidate models | The same representative evaluation set and operating constraints |

**Recall:** When would a predictable workflow be easier to operate than an agent?

## choose-capability | Choose a model, tool, or retrieval service

| Need | Start with | Check before deciding |
| --- | --- | --- |
| Open ended generation or synthesis | A model suited to the task | Quality, latency, cost, input modality, and output contract |
| A bounded text, speech, or vision operation | A Foundry Tool | Whether a managed task service already handles the required operation |
| Find a specific value or phrase | Keyword retrieval | Whether the indexed field and analyzer preserve the term |
| Find passages with related meaning | Vector retrieval | Embedding compatibility and relevance on representative queries |
| Blend literal and semantic matching | Hybrid retrieval | Results from both branches and the final ranking |
| Act on live business data | An authorized API tool | Caller scope, argument validation, and approval for side effects |

Use structured document extraction when a fixed schema, source location, and confidence support review. Use a multimodal model when the task needs flexible reasoning about mixed media.

## deploy-decision | Separate hosting choice from processing and capacity

```mermaid
flowchart TD
  A[Choose how the model is hosted] --> B{Custom or open model needing dedicated compute?}
  B -->|Yes| C[Managed compute]
  B -->|No| D[Serverless API]
  D --> E{Where may inference process?}
  E -->|No geography constraint| F[Global processing]
  E -->|Within a data zone| G[Data Zone processing]
  E -->|Specific Azure geography| H[Geography scoped option]
  F --> I{Traffic pattern?}
  G --> I
  H --> I
  I -->|Variable or bursty| J[Standard capacity]
  I -->|Steady and predictable| K[Provisioned capacity]
  I -->|Asynchronous bulk work| L[Batch capacity]
```

Choose the hosting option first, then the processing boundary and capacity model. Validate actual model availability and current terms before implementation.

## diagnostic-boundaries | Trace failures through distinct boundaries

| Observation | Compare |
| --- | --- |
| Token limit errors during traffic spikes | Request and token rates per deployment and time window |
| A 429 response | Error details, retry guidance, configured limits, and current response headers |
| A model call is forbidden | The runtime identity and its data role at the target |
| A private endpoint resolves publicly | Private DNS records and the network link for the expected hostname |
| A document is missing from results | Indexer output and expected index records before ranking |
| Answers get slower | Per stage spans, input size, tool time, and model time |
