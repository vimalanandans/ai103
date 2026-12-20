# Plan and manage an Azure AI solution

## lesson-01 | Choose services, models, and integration

Start from the workload. A grounded support bot needs evidence retrieval and a model that can cite the evidence. A classification task with a fixed vocabulary may need only a small model or a dedicated service. Run candidate deployments on the same examples and compare quality, time, and cost.

**Demo lens:** In the model bakeoff, hold the prompt and test cases fixed. Decide which measures must pass before comparing cost.

**Recall:** A smaller model passes the same quality bar. What remaining constraints could change the choice?

## lesson-02 | Set up and deploy a Foundry solution

Separate reusable infrastructure from application configuration. Record the project endpoint, deployment name, and identity per environment. Run the deployment and a small known request in CI/CD before routing traffic.

**Demo lens:** Compare the provisioned resources with the app settings. A deployment can exist while the application still points to the wrong project or model deployment.

**Recall:** Which checks distinguish an infrastructure failure from an application configuration error?

## lesson-03 | Monitor quality, cost, and capacity

Separate rate limits, service latency, grounding failures, and ingestion problems. Track request volume, token usage, latency, failed requests, and retrieval results against a known baseline. Rising empty retrievals suggest checking ingestion and index health before changing model settings.

**Recall:** If requests succeed but citations disappear, what would you inspect first?

## lesson-04 | Secure service access

Use a workload identity with only the roles required for its calls. Verify network reachability and private DNS separately from identity and role assignment. A reachable endpoint can still reject an unauthorized caller.

**Recall:** How would you distinguish a DNS failure from a data plane permission failure?

## lesson-05 | Measure and govern responsible AI

Use representative cases and report outcomes for groups that might be hidden by an overall average. Include language or dialect slices where they affect behavior. Combine evaluations with runtime controls, audit records, and human review for consequential actions.

**Recall:** What would you add if general tests pass while one customer dialect fails?

## plan-selection-map | Route from the requirement to a service

```mermaid
flowchart TD
  A[Workload requirement] --> B{Primary task}
  B -->|Create or reason in language| C[Foundry model]
  B -->|Retrieve private content| D{Corpus needs}
  D -->|Small managed file collection| E[File search]
  D -->|Custom schema or filters| F[Azure AI Search]
  D -->|Multiple sources with shared access policy| G[Knowledge layer]
  B -->|Extract grounded fields| H[Document analyzer]
  B -->|Bounded speech or language task| I[Foundry Tool]
  B -->|Change live business state| J[Authorized application tool]
```

The service names and feature boundaries change. Use this as a decision framework, then verify the selected capability in current Microsoft documentation.

## plan-triage | Distinguish quota, capacity, and access failures

A throttle response alone does not identify its cause. Inspect status, error text, retry headers, deployment limits, and request estimates. Retry only transient failures with bounded backoff. A missing role assignment requires an authorization correction, not more retries.

For service operations, separate control plane actions such as provisioning from data plane actions such as inference. Test the same operation using the actual runtime identity.

## plan-release | Make deployment changes reproducible

Capture infrastructure, project configuration, and deployment names as versioned inputs. Test authenticated inference against the intended deployment before promotion. Separate environments so routing changes can be rolled back by configuration.
