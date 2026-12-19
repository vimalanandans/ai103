---
title: "Free AI-103 cheat sheet & exam topics"
source: "https://www.savemycert.com/cheat-sheet/azure-ai-apps-agents-developer-associate/"
author:
  - "[[SaveMyCert]]"
published: 2026-12-08
created: 2026-12-19
description: "All AI-103 exam topics on one page: the key fact from every lesson, grouped by domain. A free Microsoft Certified: Azure AI Apps and Agents Developer Associate last-day cheat sheet."
tags:
  - "clippings"
---
## AI-103 cheat sheet — every exam topic on one page

140 key facts across 5 exam domains — every topic on the AI-103 blueprint, with the exam pattern behind each. A condensed cheat sheet, distilled from the full [AI-103 revision notes](https://www.savemycert.com/revision/azure-ai-apps-agents-developer-associate/). Skim it the week of your exam.

## Plan and manage an Azure AI solution

28% of the exam

### AI-103: Choose Foundry Models, Retrieval Methods and Agent Tools

- Image in, text out needs a multimodal chat model; text in, image out needs an image generation model; vectors for search come only from an embedding model.
- A reasoning model fixes wrong multistep conclusions when the right facts are already in context; it does not fix missing knowledge and is slower per request.
- For narrow, high-volume tasks pick the cheapest model that meets the measured accuracy bar — a small or fine-tuned small model; Foundry Local runs SLMs on-device and offline.
- Model router chooses a model per request behind one deployment; its context limit is the smallest model's, so long inputs need a model subset of long-context models.
- Prefer a prebuilt Foundry Tool when it does the whole job: Content Understanding for schema fields with confidence, Speech custom models, Translator document translation, Language PII redaction.
- RAG for private, changing knowledge with citations; fine-tuning for style and format; structured outputs for a fixed JSON schema.
- Hybrid search (search\_text plus vector\_queries, merged with RRF) handles exact codes and meaning; the semantic ranker reorders top results using a semantic configuration and query\_type semantic, with no re-embedding.
- Integrated vectorization needs an indexer skillset with Text Split and embedding skills plus a vectorizer on the vector profile; changing embedding models means re-embedding every document.
- Foundry IQ knowledge bases give agents shared, multi-source, permission-aware, cited agentic retrieval; file search covers uploaded files; the Azure AI Search tool uses an existing index as-is; Memory keeps per-user context.
- Function calling runs in your app, the OpenAPI tool lets the service call your API; MCP allowed\_tools limits tools and require\_approval always gates each call; prompt agent = configuration, hosted agent = your code, Responses API = agent defined in your app.
How the exam tests this

Expect short scenarios — a company, its data and a requirement such as minimizing development effort, lowest cost, offline use, citations or least privilege — followed by "what should you use?". The deciding detail is usually one constraint: whether the gap is knowledge, style or reasoning; whether the input is text, an image or a document; whether a prebuilt Foundry Tool already does the job; whether a query must match exact identifiers; who executes a tool call; and where agent code runs. Some items show a short Azure AI Search Python call and ask which parameter completes it and several ask you to select two components that work together.

### AI-103 Set Up AI Solutions in Foundry: Deployment Types, Agent Setup and CI/CD

- A Foundry resource holds model deployments, networking and resource-level RBAC; Foundry projects hold agents and files. Separate resources isolate environments; projects under one resource share deployments.
- Upgrading an Azure OpenAI resource to a Foundry resource keeps its endpoint and keys; hub-based projects are Foundry (classic).
- The deployment type, not the resource region, decides where prompts are processed: Global (any region), Data Zone (a multi-country zone), Standard and Regional Provisioned (one Azure geography).
- Provisioned (PTU) gives predictable latency for steady volume; Batch is about half price with a 24-hour target and its own quota; Developer is a 24-hour, no-SLA deployment for testing fine-tuned models.
- service\_tier: priority buys latency per token, default overrides a priority deployment, flex is half price but preemptible with no automatic fallback.
- Serverless API has built-in filters and data-zone options; managed compute hosts open-weight models on Foundry-managed GPUs billed hourly, with no geography types and no built-in filtering.
- versionUpgradeOption: OnceNewDefaultVersionAvailable, OnceCurrentVersionExpired or NoAutoUpgrade (plus a migration plan before retirement).
- Deployment type is the deployment's sku.name, so Azure Policy on sku.name governs which types can exist.
- Standard agent setup: Cosmos DB for threads, Storage for files, AI Search for vector stores; capability settings cannot change on an existing project.
- Hosted agent versions are immutable, one version serves all traffic, scaling is per session, and each agent has its own Entra agent identity; pipelines use OIDC and an evaluation gate before prod.
How the exam tests this

Questions in this topic are scenario-based. Deployment items give a residency rule, a traffic pattern and a cost or quota constraint and ask for the deployment type or processing tier, so you need to separate where prompts are processed (Global, data zone, geography) from how capacity is billed (per token, PTU, batch). Infrastructure items ask how to split teams or environments across Foundry resources and projects, how to keep an Azure OpenAI endpoint while moving to Foundry, and how to restrict deployment types with policy. Agent items contrast basic and standard setup, which resource stores which data, prompt and hosted agents, hosted agent versioning, protocols and identity. Expect short CLI and Python snippets asking which parameter, value or method completes them, version upgrade options, and pipeline items on OIDC sign-in and evaluation inputs. Some items ask you to select two answers.

### AI-103 Manage, Monitor and Secure Foundry AI Systems: Quotas, Cost, Evaluation, Search Health and Keyless Access

- Quota is a TPM pool per subscription, region, model and deployment type; free capacity by lowering another deployment of the same model, because new resources don't add quota.
- The rate limiter counts actual input and generated tokens (max\_tokens reserves nothing) and enforces RPM over 1–10 second windows; fix 429s with paced sends and backoff with jitter.
- Provisioned gives predictable throughput and cost, Batch halves the price for work that can wait a day on separate quota, and spillover sends PTU overflow to a same-resource, same-version standard deployment.
- Budgets alert on actual or forecasted spend but never cap it; per-project chargeback uses Foundry's automatic project tag in Cost Management.
- Application Insights powers the Agent Monitoring Dashboard and tracing; continuous evaluation scores live traffic (project identity needs Foundry User), scheduled evaluation scores a fixed dataset to catch drift.
- A filtered prompt returns HTTP 400 content\_filter, a filtered completion returns finish\_reason content\_filter, and an error inside content\_filter\_results means the filter didn't run.
- Without ground truth use Groundedness (answer vs context) and Retrieval (context vs query); with labels add Response Completeness and Document Retrieval.
- Per-document indexing failures live in the indexer's execution history; maxFailedItems -1 keeps a run going past bad files; replicas fix query throttling, partitions fix storage.
- Filter weak chunks on @search.rerankerScore (0–4), not the RRF @search.score, and use debug to see hybrid subscores.
- Keyless = managed identity + Foundry role + disableLocalAuth, with tokens for https://ai.azure.com/.default; user-assigned identities need AZURE\_CLIENT\_ID set to their client ID.
How the exam tests this

Questions in this topic are Microsoft associate-style scenarios: a Foundry or Azure AI Search setup, a symptom or requirement, and a constraint such as least privilege, no stored keys, no client code changes, no new private endpoints, no extra cost or keeping guardrails unchanged. Expect to diagnose 429 throttling from metrics, rebalance quota, pick a deployment type for cost and latency, configure spillover, and attribute or alert on spend. Monitoring items ask which signal, evaluator, evaluation type, dashboard prerequisite or log answers a question, including content filter response codes and RAG evaluators with or without ground truth. Search items cover indexer execution history and failure tolerance, replicas versus partitions, vector index quota, diagnostic settings and relevance scores. Security items ask for the token scope, credential class, managed identity type and selection, the least-privilege Foundry or Search role, private DNS for on-premises clients, agent virtual network injection and indexer access to firewalled storage. Some items complete short Python snippets, and several are select-two.

### AI-103 Responsible AI in Foundry: Guardrails, Safety Evaluations, Auditing and Agent Governance

- A guardrail is a set of controls, each a risk plus intervention points plus an action; Microsoft.DefaultV2 can't be edited, and core harm controls can be overridden but not deleted.
- Pick the intervention point where the risky content exists: tool call for data an agent sends out, tool response for content a tool returns, output for the reply. Tool controls work only on moderation-supported tools such as OpenAPI, not MCP.
- Blocking level Low blocks only high-severity content and High blocks low and up; annotate-only or Off on outputs needs approval for modified guardrails.
- Document attack detection is off by default and needs documents wrapped in the documents delimiter; Spotlighting is an optional, token-costly, Chat Completions-only add-on.
- An agent's own guardrail fully replaces its deployment's; raiPolicyName applies to every caller of a deployment, x-policy-id overrides for one request.
- Hosted agents need rai\_config with a full ARM ID (empty rai\_config means DefaultV2, none means no screening); the invocations protocol also needs invocations\_moderation with a response\_mode covering every reply shape.
- Harm evaluators score 0–7 with a default threshold of 3; ungrounded attributes needs context, and the agentic evaluators and red-team categories need agent runs in the cloud.
- Trace everything in production but turn content recording off; images from Azure OpenAI carry signed C2PA Content Credentials automatically.
- Restrict tools with allowed\_tools, gate the rest with require\_approval (a never list keeps future tools gated), and use Task Adherence to escalate only misaligned calls.
How the exam tests this

Questions in this topic are Microsoft associate-style scenarios: a Foundry model deployment, prompt agent or hosted agent, a risk or audit requirement, and a constraint such as keeping a guardrail's other controls, still showing flagged content, covering tools added later, apps you can't change, unknown outbound hosts, or not storing customer content. Expect to pick a risk, intervention point, blocking level or annotate mode; explain why a guardrail doesn't take effect for an agent, a tool or a request; configure rai\_config, invocations\_moderation and egress rules for hosted agents; choose groundedness settings, a safety evaluator, a red-teaming setup or an explanation signal; and design tracing, log access, provenance checks, require\_approval values, allowed\_tools and credential handling. Some items complete short Python snippets, and several are select-two.

## Implement generative AI and agentic solutions

33% of the exam

### AI-103: Build Generative Apps with Foundry — Models, RAG, Tools and Evaluation

- AIProjectClient takes the project endpoint https://\<resource>.services.ai.azure.com/api/projects/\<project> and an Entra ID token credential only; get\_openai\_client() gives an OpenAI client with the same sign-in. Read project connections with connections.get\_default or connections.get (include\_credentials=True only when you need a stored key).
- On the v1 API, use OpenAI() with a base\_url ending in /openai/v1/, no api-version, and a bearer token provider for keyless calls; 404 points at the path, 401 at the credential.
- The model parameter is always the deployment name; discover names with project.deployments.list instead of hard-coding them per environment.
- Check the model card: codex models are Responses API only, partner models such as DeepSeek work through v1 chat completions, and some models have no tool calling.
- Images go in input\_image (URL, base64 data URI or file\_id) and PDFs in input\_file (file\_url or file\_id); detail low saves tokens on coarse checks.
- Chain turns with previous\_response\_id, or with store=False resend the output items plus reasoning.encrypted\_content; stream=True fixes perceived latency, background=True with store=True handles long tasks.
- RAG is retrieve, augment, generate: label chunks with IDs, let the app map IDs to URLs, allow a not-found answer, and rewrite follow-ups into standalone queries before searching.
- Query vectors must come from the same embedding model as the index, and a vector query always returns k results; On Your Data has been retired, so use Foundry IQ or app-side retrieval.
- Your code runs every function call and returns one function\_call\_output per call\_id; tool\_choice controls whether and which tool is called, parallel\_tool\_calls=False handles dependent calls.
- Groundedness catches added claims, Response Completeness catches missing points, safety evaluators need no judge deployment, and dataset runs map {{item.field}} while target runs use {{sample.output\_text}}.
How the exam tests this

Expect short scenarios — a developer, a Foundry project and a requirement such as keyless authentication, fewest code changes, no per-environment configuration, no stored responses, citations that must be real, or no judge-model deployment — followed by "what should you do or configure?". Many items show a few lines of Python using AIProjectClient, the OpenAI client, the Responses API or Azure AI Search and ask which value, field or call completes it, so know the exact names: endpoint formats, input\_image and input\_file items, call\_id, response.output\_text.delta, text.format versus response\_format, VectorizedQuery versus VectorizableTextQuery, and {{item.\*}} versus {{sample.output\_text}}. Evaluation items hinge on matching the evaluator to what must be detected and to the data available, and several items ask you to select two actions that work together.

### AI-103: Build Foundry Agents — Tools, Memory, Multi-Agent Workflows and Evaluation

- Instructions carry the agent's role, scope, tool decision rules and what to do on empty results; tool\_choice=required (set by the app) is the deterministic way to force a tool call.
- Strict function schemas list every property in required and set additionalProperties to false; optional fields allow null. enum restricts values, required makes a field mandatory.
- The app runs functions: return a function\_call\_output per call with the matching call\_id, all outputs in one request. Runs expire after 10 minutes, so slow work returns a job status.
- Conversations store every item but truncate the model input past the context window; store=false with app-held history is the only option when nothing may be persisted.
- Memory scope {{$userId}} uses x-memory-user-id if sent, else the caller's Entra identity — a backend serving many users must send the header. TTL only applies to stores created after TTL support.
- Azure AI Search tool: filter applies to every query; keyless access needs Search Index Data Contributor + Search Service Contributor on the Foundry account's managed identity. File search allows one vector store per agent and per conversation.
- OpenAPI tools need OpenAPI 3.0/3.1, letter/-/\_ operationIds and JSON bodies; API keys live in a project connection plus securitySchemes. Toolboxes share tools through one MCP endpoint but can't hold function tools.
- The A2A tool keeps the calling agent in charge (incoming A2A on the target, Foundry Agent Consumer for the caller); handoff transfers the user. Connected Agents isn't in the new Agent Service, and portal workflows were retired on 1 December 2026.
- Enforce approvals in the platform: require\_approval {"never": \[...\]} gates everything unlisted; approval\_mode="always\_require" gates a function; request\_info asks for input; checkpoints make waits survive restarts.
- Match evaluators to the failing step (Task Adherence, Tool Input Accuracy, Tool Output Utilization, Task Navigation Efficiency with matching\_mode) and keep content recording to development.
How the exam tests this

Expect Microsoft-style scenarios: a company, a Foundry agent with some tools, a symptom (a function call that never produces an answer, a 401 or 403, an "Invalid tool schema" error, memories leaking between users, a run that expires, an early detail the agent forgets) and a constraint such as least privilege, no stored history, least custom code, no redeployment, or enforcement by the platform rather than the model. Some items show a short Python snippet with a blank and ask which line or value completes it, so read SDK field names precisely rather than recognising them loosely. Others describe a failure and ask for the evaluator, orchestration pattern or tool setting that fits, and some are select-TWO items where a complete fix needs two separate changes — judge each option on whether it is necessary on its own.

### AI-103: Optimize and Operationalize Generative AI — Parameters, Reflection, Tracing and Model Routing

- Lower temperature for repeatable output, raise it for variety; top\_p is the alternative control — change one of the two, not both.
- Reasoning models reject temperature, top\_p, penalties and max\_tokens; use max\_completion\_tokens on Chat Completions and max\_output\_tokens on the Responses API.
- Reasoning tokens are hidden, billed as output and count toward the output cap; a small cap can return an incomplete or empty response, so reserve about 25,000 tokens while learning a workload.
- Reasoning effort controls thinking depth and verbosity controls answer length; none (gpt-5.1+) is for latency-critical work, minimal is original GPT-5 only, and gpt-5.1 defaults to none.
- Chain-of-thought prompting is for non-reasoning models; for reasoning models request a reasoning summary — other ways of extracting reasoning are unsupported.
- Self-critique needs a grounded critic, explicit criteria, a round limit and, when failures are rare, revision only for outputs that fail a fast check.
- Built-in evaluators return score, reason, label and a threshold (default 3); code-based custom evaluators are deterministic but have no network, endpoint-based ones can call your services.
- Set AZURE\_EXPERIMENTAL\_ENABLE\_GENAI\_TRACING before instrument(), get OpenAI clients after it, and remember @trace\_function always records parameters.
- Prompt caching is automatic from 1,024 tokens with an identical prefix: static content first, dynamic content last; cached\_tokens and reasoning\_tokens are subsets of their totals.
- Use model router for managed per-prompt selection (Balanced, Quality, Cost, subsets); use your own classifier, cascade or rules engine when routing must be auditable, reach custom deployments or be deterministic.
How the exam tests this

Expect Microsoft-style scenarios: a company, a model deployment (gpt-4.1, a GPT-5 reasoning model or a model router), a symptom — output that varies run to run, an HTTP 400 after a model migration, an incomplete response with no text, cached\_tokens stuck at 0, client spans that don't link to server spans, an answer that reached users unfiltered, a critic that approves everything — and a constraint such as minimal development effort, no code changes, keep automatic model selection, deterministic and auditable, or no extra requests. Several items hinge on exact names: which API uses max\_completion\_tokens versus max\_output\_tokens, which usage field holds cached or reasoning tokens, which effort values a given model accepts, and the order of tracing setup calls. Some show a short Python snippet. Select-TWO items usually need two independent changes, or two signals that each answer half of the requirement, so judge each option on its own.

## Implement computer vision solutions

13% of the exam

### AI-103: Image and Video Generation and Editing in Foundry — GPT-image, FLUX and Sora 2

- dall-e-3 was retired on 4 March 2026; move to a GPT-image deployment, which uses the same images API but returns b64\_json instead of a URL.
- GPT-image-2 is generally available and takes custom sizes (edges in multiples of 16); GPT-image-1, 1.5 and 1-mini need limited-access approval and offer three fixed sizes.
- Lower quality generates faster; streaming with partial\_images shows previews sooner but doesn't finish sooner; output\_compression only shrinks JPEG files.
- A transparent background needs background="transparent" with output\_format="png".
- Edits are multipart/form-data with up to 16 PNG/JPG images under 50 MB; a mask must be a PNG of the same size whose editable area is fully transparent.
- input\_fidelity=high preserves faces from input images, but gpt-image-1-mini doesn't support it.
- Only FLUX.1-Kontext-pro and FLUX-1.1-pro use the Image API; provider parameters such as seed, guidance, steps and aspect\_ratio need the BFL API (availability varies by model), whose URL uses the model path, not the model ID.
- Sora 2 videos.create returns a queued job: poll, then download\_content, and store the MP4 within 24 hours.
- The Sora 2 API lists size 720x1280 or 1280x720 and seconds 4, 8 or 12; input\_reference must match size exactly.
- videos.remix edits a completed video while keeping its structure; make one clear adjustment per remix, and remember Sora 2 rejects real people and input images with faces.
How the exam tests this

Expect scenario items that describe a company, an image or video deployment in Foundry and a requirement, then ask you to pick the model, call or parameter that meets it. Many items show parameter values or short OpenAI-client calls, so know the exact names: images.generate, images.edit, b64\_json, quality, output\_format, background, stream with partial\_images, input\_fidelity, videos.create, videos.retrieve, download\_content, videos.remix, size, seconds and input\_reference, plus the FLUX routes and model paths. Troubleshooting items describe a request that fails or behaves unexpectedly and ask what to change; some are multi-select.

### AI-103: Multimodal Understanding with Vision Models and Azure Content Understanding

- Images reach a vision model as input\_image parts with a fetchable URL or a base64 data URL; a local file path or a file name in text gives the model no pixels.
- detail low means one 512 x 512 view; high adds detailed tiles for small text and fine features. It changes input resolution, never answer length.
- Caption length and focus come from instructions; one request can carry several images (10 per chat request in Microsoft's vision how-to; check the model's limit) for one combined caption.
- Grounded visual QA needs an answer-only-from-the-image instruction with an abstain path, high detail for fine evidence, and for video, retrieval over timed prebuilt-videoSearch segments with cited start times.
- Alt text: empty alt for decorative images, purpose-in-context plus informative text for others, and a short alt plus a long description for charts.
- Custom analyzers derive from prebuilt-document, -image, -audio or -video; image analyzers support generate and classify, and text-heavy images belong in document analyzers with source and confidence.
- Content Understanding runs on your Foundry deployments: resource defaults for everyone, a per-request modelDeployments override for one caller; the models property takes model names, not deployment names.
- Video: enableSegment false gives one value per video; true with one contentCategories entry (video allows only one) gives timed segments, optionally routed by analyzerId.
- returnDetails adds transcriptPhrases and cameraShotTimesMs; the analyzer samples about 1 fps at 512 x 512; analyzeBinary caps at 200 MB / 30 minutes, analyze by URL at 4 GB / 2 hours.
- Pro mode lived only in the retired 2025-05-01-preview API; agentic mode (config.workflow "agentic", 2026-06-01-preview) replaces it for document analyzers only.
How the exam tests this

Expect short scenarios — a company, its Foundry setup and a requirement such as least development effort, a single call, no public storage or other teams unaffected — where the answer is a specific setting or design: an input\_image part with a data URL, the detail value, instructions vs fine-tuning for caption style, an abstain instruction, alt-text rules for decorative and complex images, a base analyzer and field method, resource defaults vs per-request modelDeployments, enableSegment and contentCategories, returnDetails elements, analyze-by-URL limits, and agentic mode as pro mode's successor. Some items show a short Python Responses API or JSON analyzer snippet and ask which value to change, and some are Select TWO. Distractors are usually real settings that do a different job (returnDetails, temperature, max\_output\_tokens, segmentPerPage) or retired and AI-102-era options.

### AI-103: Responsible AI for Images — Content Safety, Prompt Shields and Visual Policy

- Analyze Image scores Hate, Sexual, Violence and Self-harm; the app compares each severity with its own threshold — the API never blocks.
- Image severities use only 0, 2, 4 and 6 (safe, low, medium, high); write image thresholds against those values.
- Images must be at most 4 MB and 50 x 50 to 7,200 x 7,200 pixels; animated images are judged by their first frame only.
- With a blobUrl, the Content Safety resource's system-assigned identity reads the blob and needs Storage Blob Data Contributor or Owner.
- The image-with-text API with enableOcr judges an image and its text together, but only up to 1,000 characters; score longer text with Analyze Text.
- Guardrail blocking levels: Low blocks high only, Medium blocks medium and high, High blocks everything above safe; safe content is never blocked.
- Turning a harm control off on outputs needs modified-guardrail approval; on inputs it doesn't.
- Prompt Shields reads text, not pixels: extract image text and send it in the documents array, then act on documentsAnalysis\[\].attackDetected.
- Content Credentials are an automatic, signed C2PA manifest seen only with verification tools; a visible label must be composited by the app.
- New or organisation-specific symbols need a deployed custom categories (rapid) image incident; blocklists and standard custom categories are text-only.
How the exam tests this

Expect short scenarios in which a company moderates uploads or generated images under a constraint — no model in the flow, no moderation code, no keys or SAS tokens, within a day without training, one request, least custom code, or the same decision for the same signals. You choose the right service (Analyze Image, the image-with-text API, a guardrail, Prompt Shields, a rapid image incident, a Content Understanding analyzer), the right setting (blocking level, intervention point, enableOcr, role assignment), or interpret results such as image severities and documentsAnalysis. Short Python items ask you to complete an SDK or REST call, and some items combine two facts, such as the trimmed image scale with an app threshold, or the per-request limits with a batching decision.

## Implement text analysis solutions

13% of the exam

### AI-103: Text Analysis, PII, Content Safety and Translation with Foundry

- Standard entities: prebuilt NER. Own categories with labels, offsets and retraining: custom NER. Own categories, no labels, values only: a prompted model with a strict schema.
- Strict structured outputs need every property in required and additionalProperties false on every object; express optional values as a null union.
- Fixed label lists belong in an enum; instructions and temperature 0 reduce but never prevent off-list values.
- Content larger than the context window is chunked and summarized in levels; truncation, partial input and max\_output\_tokens all lose coverage.
- Sentiment analysis and opinion mining are legacy Azure Language features for existing apps; tone, sarcasm and new builds use a language model with a schema.
- Content Safety text analysis screens any text: EightSeverityLevels gives 0–7, blocklists catch policy terms, haltOnBlocklistHit (default false) skips further analysis on a hit. Model guardrails see only model traffic.
- PII detection returns redacted text plus each entity's category and confidence score; categories\_filter narrows what is masked.
- In Translator 2026-06-06, deploymentName defaults to general NMT; tone and gender need an LLM deployment; allowFallback false makes unsupported pairs fail; LLM translation is unavailable behind a private endpoint.
- referenceTextPairs (up to five) override adaptiveDatasetId; a Custom Translator model is the NMT-only route to your terminology.
- Try instructions and examples first, enforce with a schema, and fine-tune only when long per-call examples are the cost problem.
How the exam tests this

Expect short scenarios that describe a company's text workload and one or two constraints, then ask what to use, change or configure. The deciding detail is usually a constraint: standard or custom categories, labelled data or none, offsets needed or not, an existing app or a new build that must avoid legacy features, whether a language model is in the path, a private endpoint, NMT-only compliance, a same-day or no-training rule, cost at volume, or a per-string length limit. Several items show short Python or JSON request bodies — TextAnalyticsClient calls, Responses API json\_schema definitions, Content Safety analyze requests, Translator targets — and ask which parameter or schema change fixes a stated symptom, so know what each parameter does and what it doesn't. Some items ask you to select two actions that together meet a requirement.

### AI-103: Speech Solutions — Voice Agents, Custom Speech and Speech Translation

- Live audio → real-time Speech SDK; one file, synchronous → fast transcription (display form only); many stored files → batch transcription (lexical form available, custom model without an endpoint).
- Select a voice with speech\_synthesis\_voice\_name; SSML (prosody rate, break time, styles) needs speak\_ssml\_async; Raw formats have no header, and 8 kHz mu-law is North American/Japanese telephony while A-law is European.
- Output pronunciation is fixed on the TTS side: sub for a one-off spoken alias, a case-sensitive PLS custom lexicon (phoneme or alias) for every reply, custom\_lexicon\_url in Voice Live.
- Voice Live is the managed speech-to-speech layer: noise suppression, echo cancellation, end-of-turn detection, avatars; agent mode takes agent\_name + project\_name and requires Entra ID.
- Phrase lists are runtime, no-training boosts for modest lists; they don't work in batch transcription or with whisper/gpt-4o-transcribe in Voice Live — use custom speech or azure-speech instead.
- Custom speech data follows the error: text for vocabulary, audio + human-labeled transcripts for noise and accents (and for WER testing), plus pronunciation and display formatting rules.
- A custom speech model needs a custom endpoint and endpoint\_id for real-time recognition and speech translation, batch references it directly, and fast transcription/LLM Speech take none; per-language custom models go in SourceLanguageConfig; Voice Live custom\_speech maps locale to model ID, azure-speech only, same Foundry resource.
- Professional custom voice = one brand voice from studio data (azure-custom + endpoint\_id); personal voice = a user's own voice from a short sample with consent (azure-personal).
- Audio reasoning needs the audio itself (input\_audio parts to gpt-4o-audio-preview); Realtime API uses WebRTC for clients with a backend-minted ephemeral token, WebSockets server to server.
- Speech SDK translation: locale source, language-code targets, event synthesis for one target only; Live Interpreter follows language switches (open range) and adds personal voice; whisper translates only into English.
How the exam tests this

Expect short scenarios — a contact center, a kiosk, a dictation app or a voice agent — with one deciding requirement such as least engineering effort, no training data, no hosted endpoint, one synchronous call, recognize the audio only once, no credential in the browser, or output in the speaker's own voice, followed by "what should you use or configure?". Many items hinge on whether a problem sits on the recognition side or the output side, and on which feature works on which path (phrase lists, custom models, language detection). Short Python snippets ask which SpeechConfig property, SSML element, content part or call arguments complete the code, and several items ask you to select TWO actions that must both be done.

## Implement information extraction solutions

13% of the exam

### AI-103: Build Retrieval and Grounding Pipelines with Azure AI Search

- Supported source and no upload code means an indexer on a schedule; blob change detection uses LastModified automatically.
- Native blob soft delete detection needs versioning off and must exist from the first run; deletions take effect on the next indexer run.
- fieldMappings read source fields before skills run; outputFieldMappings send skill outputs to the index. Use base64Encode to turn a path into a valid key.
- Scans need imageAction plus the OCR skill, and the Text Merge skill is what puts image text into the content that gets chunked and embedded.
- For new layout-aware skillsets use the Azure Content Understanding skill: Markdown tables, cross-page chunks, locationMetadata page ranges, and allowSkillsetToReadFileData for file\_data.
- Index projections: never map the parent key, use a keyword-analyzed string key and a filterable string parent field, and skipIndexingParentDocuments for chunk-only indexes.
- Embedding skill dimensions must equal the vector field's; chunk anything over about 8,000 tokens; empty apiKey and authIdentity means the system-assigned identity.
- Built-in skills are free for 20 documents per indexer per day; a keyless AIServicesByIdentity attachment removes the limit with no region requirement.
- Custom Web API responses must echo every recordId; tune batchSize, timeout (max PT230S) and degreeOfParallelism (max 10) together.
- Verbalize diagrams that must be explained, embed images directly for look-alike search; use Content Understanding audioSearch and videoSearch analyzers for media.
- One Azure AI Search tool targets one index; a knowledge base over several indexes connects through a RemoteTool MCP connection, with a per-request user token for permission trimming.
How the exam tests this

Expect scenario items about an ingestion or retrieval pipeline that isn't behaving — an empty content field, stale or orphaned documents, missing chunks, a 403, a timeout — or a new requirement such as citing page ranges, searching by photo, or answering from videos. The deciding detail is usually a constraint: no upload or custom code, no API keys, least privilege, the index must not be rebuilt, slower indexing is acceptable, or a partner's concurrency limit. Several items show a short JSON or Python fragment (a mapping, a projection selector, a custom skill response) and ask what to change, and some ask you to select two changes that together fix the problem.

### AI-103: Extract Content from Documents with Azure Content Understanding

- Content extraction analyzers need no generative model: prebuilt-read for text and barcodes, prebuilt-layout for structure, prebuilt-digitalParse for born-digital files and, in the GA API, embedded metadata.
- prebuilt-documentSearch is the RAG ingestion analyzer: markdown plus figure descriptions, Chart.js and Mermaid analysis, annotations and a summary, with no schema to write.
- Custom analyzers derive only from prebuilt-document, prebuilt-image, prebuilt-audio or prebuilt-video; turn on the figure options yourself to get documentSearch-style figures.
- enableOcr, enableLayout, enableFormula and enableBarcode default to true; enableFigureDescription and enableFigureAnalysis default to false; tableFormat defaults to html.
- Markdown encodes checkboxes as ☒/☐, page numbers, headers, footers and breaks as HTML comments, sections as headings and formulas as LaTeX.
- extract returns printed values, classify returns one enum value, generate infers; write detailed, affirmative, same-language descriptions with aliases, and use arrays of objects for repeated rows.
- Confidence and grounding come from estimateFieldSourceAndConfidence (analyzer) or estimateSourceAndConfidence (field); source locates the value on the page, spans in the markdown.
- Labeled samples come after refined descriptions, one per underperforming layout, measured on a fixed test set; they can't fix generate fields or OCR misreads.
- contentCategories with enableSegment splits and routes mixed files; add an 'other' category, use segmentPerPage for one form per page and omitContent for routed results only.
- Analyze is asynchronous (202 plus Operation-Location to poll); read contents\[0\].markdown and fields, and copy prebuilt analyzers into your own for production.
How the exam tests this

Expect short scenarios such as a records office, an insurer, an accounts-payable team or a RAG ingestion job, each with one deciding requirement: lowest cost, no model deployed, born-digital files, an air-gapped site, no labeled data, least development effort, a stable schema across API versions, or a reviewer who must jump to the value on the page. Questions ask which analyzer to call, which content option to switch on or off (and what an empty config does), how the markdown represents checkboxes, pages, tables and figures, which field method fits each value, which grounding property a feature needs, what labeled samples can and can't fix, how to configure classification and splitting, and which line or property completes a Python SDK or REST call. Several are select-TWO items, and wrong options are usually real settings that fail only on the stated constraint, so know each option's default and exact effect.

Facts fresh? Prove it.

Drill AI-103 practice questions with an explanation on every option.

[Practice now](https://www.savemycert.com/practice/azure-ai-apps-agents-developer-associate/)

## Where these AI-103 facts came from

## AI-103 cheat sheet: your questions

## Source

Exam structure, domain weights and scoring on this page come from the official AI-103 exam guide.

- [Microsoft AI-103 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103) — Microsoft Learn