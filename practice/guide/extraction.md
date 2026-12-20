# Information extraction solutions

## lesson-17 | Build retrieval and grounding pipelines

Ingest and enrich source material, split it into searchable units, and retain metadata and provenance. Keyword search handles exact terms, vector search handles semantic similarity, and hybrid retrieval supports both. Test the index directly before testing an agent that uses it.

**Recall:** How would you search when product codes must match exactly but user descriptions vary?

## lesson-18 | Extract information from documents

Use OCR for visible text, layout analysis for reading order and regions, and field extraction for downstream values. Keep page and field evidence with the result. Use a known fixture to check empty, uncertain, or conflicting outputs before handing data to automation.

**Recall:** What should you retain if a reviewer needs to locate an extracted field on the original page?

## search-stages | Locate where information drops out

```mermaid
flowchart LR
  A[Source and metadata] --> B[Indexer and extraction]
  B --> C[Enrichment and chunking]
  C --> D[Projection and field mapping]
  D --> E[Searchable index]
  Q[Query and access filter] --> F[Keyword and vector branches]
  E --> F
  F --> G[Merge and optional reranking]
  G --> H[Top results and source references]
```

A ranking layer can reorder eligible candidates. It cannot restore a document that indexing omitted or a candidate that retrieval never returned. Filters need fields that are stored and filterable. When filtering vector results, choose the filter mode with its recall, latency, and preview limits in mind.

## extract-or-reason | Select a document output

Use extraction for values stated in source material, classification for a predefined category, and generation for a new summary or description. Pick text-only or layout-aware extraction according to whether tables, regions, and reading order affect the answer.

When source grounding and confidence are available and configured, use them as review signals. Low confidence or insufficient source evidence should route to a human path before high-impact automation.
