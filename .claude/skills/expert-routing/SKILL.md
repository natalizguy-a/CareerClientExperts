---
name: expert-routing
description: Choose the fewest experts that cover a request and plan them in parallel waves.
---

# expert-routing

Choose the fewest experts that cover a request and plan them in parallel waves.

## Steps

1. Classify the request: job search (A), clients (B), both, or team / design.
2. Use knowledge/orchestrator/docs/routing-table.md.
3. Group experts into waves; an expert joins the earliest wave in which all its inputs exist.
4. Write each expert a self-contained brief (they can't see the conversation).

## Used by

`orchestrator`
