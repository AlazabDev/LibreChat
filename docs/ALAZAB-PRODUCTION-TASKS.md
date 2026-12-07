# ALAZAB production remediation

Branch: `develop` only. Baseline: `48f5241e4d678c6a665250f3b0d5d937fc0035e6`.
GitHub Issues disabled (HTTP 410); this file is the task ledger.

| ID | Task | Acceptance | Status |
|---|---|---|---|
| PRD-01 | Qualify stable upstream release | Compatible stable version, CI and staging; never relabel RC | Open |
| PRD-02 | Dedicated production env template | Correct references, no duplicate keys | Implemented; production template only, runtime pending |
| PRD-03 | Pin admin image | No latest fallback | Implemented; actual tag and pull pending |
| PRD-04 | Pin RAG image | No latest fallback | Implemented; actual tag and pull pending |
| PRD-05 | Mongo application identity | Separate readWrite user, existing-data migration | Implemented; migration/auth tests pending |
| PRD-06 | Host proxy integration | Loopback ports, no 80/443 conflict | Implemented; host routing test pending |
| PRD-07 | Meili/RAG health | Verified probes against actual images | Open |
| PRD-08 | Resource limits | Container limits and heap/cache applied | Implemented; load test pending |
| PRD-09 | Docker subnet | Configurable IPAM, collision preflight | Implemented; collision check pending |
| PRD-10 | RAG secret isolation | Explicit required variables only | Implemented; RAG image contract pending |
| HITL-01 | Human approval | Default ask, explicit deny, no persistent approval, negative tests | Implemented; negative tests pending |
| MCP-01 | Gateway restrictions | Domain allowlist, no user-created/shared servers, RBAC and tool inventory | Partial; allowlist/UI restrictions implemented, RBAC/catalog pending |
| MCP-02 | Knowledge OAuth | Verified endpoints, client_secret_basic, S256, read/write scope and callback tests | Partial; existing OAuth config retained, env aligned; live flow pending |

No production deployment or main branch changes. Do not store credentials in Git. Mark tasks verified only after runtime tests.
