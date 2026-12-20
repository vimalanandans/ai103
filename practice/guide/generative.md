# Generative AI and agentic solutions

## lesson-06 | Connect an application to Foundry

Trace the request from application identity to project endpoint, deployment, input, and output. Keep independent checks for authentication, deployment availability, and response shape. Validate a minimal request before adding application orchestration.

**Recall:** Which settings can you check before debugging the prompt?

## lesson-07 | Optimize and operate generative workloads

Compare prompt and model changes on a fixed test set. Track reliability, latency, tokens, and cost, and keep a reproducible baseline. Use traces to separate retrieval, model, and tool delays before tuning the slowest stage.

**Recall:** If the total time rises but model time stays flat, what would you inspect?

## lesson-08 | Ground answers with retrieval

Index useful content with source information and access boundaries. Retrieve relevant passages, give them to the model, and carry citations into the answer. Check retrieval coverage and answer grounding independently. Provide a clear fallback when evidence is missing.

**Recall:** If relevant documents exist but never reach the model, which layer should you improve first?

## lesson-09 | Evaluate quality and trace failures

Use cases with clear success criteria. Measure evidence support, relevance, safety, and delivery constraints independently. Inspect a trace to identify whether retrieval, prompt, model, or tool execution failed. Keep regression cases from observed failures.

**Recall:** How would you reproduce a failure that only occurs on some input categories?

## lesson-10 | Build an agent with tools and state

Define the agent's responsibility and a narrow tool schema. Validate arguments and caller permissions outside the model before execution. Distinguish conversation state from durable business records. Capture tool outcome and errors so retries can be explained.

**Recall:** What checks should run between a proposed tool call and a real business action?

## lesson-11 | Orchestrate agents and approvals

Use explicit handoffs and stop conditions when separate responsibilities require multiple agents. For actions that need sign-off, route the proposed action and context to a human and enforce approval before side effects. Keep trace IDs across handoffs.

**Recall:** When does a deterministic workflow offer a clearer alternative to multiple agents?
