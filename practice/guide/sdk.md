# SDK deep dive

## sdk-request | Keep integration boundaries explicit

Follow the course demos from identity and endpoint configuration through client construction, deployment selection, request, and result validation. Run the setup for the owning lesson and use its locked dependency versions.

```python
# Illustrative configuration boundary used by a local app
from os import environ

project_endpoint = environ["FOUNDRY_PROJECT_ENDPOINT"]
model_deployment = environ["MODEL_DEPLOYMENT_NAME"]
```

The code shows required settings and does not make a network call. Match environment variable names to the lesson template. Use the [Foundry integration lesson](/lesson/06) for the concrete client and sample request.

## sdk-diagnostics | Diagnose one integration boundary at a time

| Symptom | First check |
| --- | --- |
| Authentication or permission error | Identity and role on the target resource |
| Deployment missing | Project endpoint and deployment name |
| Response works but lacks evidence | Retrieved passages and citation handling |
| Long delay | Per step trace and dependency timing |

**Recall:** Which part of an integration can a local fixture exercise before calling Azure?
