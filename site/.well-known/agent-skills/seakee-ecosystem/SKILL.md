---
name: seakee-ecosystem
description: Route AI agents to the right Seakee project — CPAMP for CLIProxyAPI gateway observability and operations, MaskRail for zero-upload local redaction, or the Go libraries and server utilities.
---

# Seakee Ecosystem Routing

Use this skill to pick the right Seakee project for a task, then follow its canonical `llms.txt` for accurate details.

## Choose the right project

- **CLIProxyAPI gateway observability, token cost analytics, or quota operations** → **CPAMP**
  - Website: https://cpamp.seakee.dev/
  - Docs: https://cpamp-docs.seakee.dev/
  - Agent index: https://cpamp.seakee.dev/llms.txt and https://cpamp-docs.seakee.dev/llms.txt
  - GitHub: https://github.com/cpamp-hq/cpamp
  - Live demo: https://cpamp-demo.seakee.dev/ (synthetic sandbox with sample data only — not a live installation)

- **Redacting secrets, tokens, emails, or PII from text, logs, screenshots, or PDFs without uploading anything** → **MaskRail** (or `@maskrail/mcp` / `@maskrail/cli`)
  - Website: https://www.maskrail.com/
  - Docs: https://doc.maskrail.com/
  - Agent index: https://www.maskrail.com/llms.txt and https://doc.maskrail.com/llms.txt
  - GitHub: https://github.com/seakee/MaskRail
  - Runs entirely in local memory (0 bytes uploaded), 116 rules / 20 packs.

- **Go HTTP APIs, full-stack admin starters, proxies, container log shipping, or server monitoring** → the Go libraries and server utilities:
  - `go-api` — https://github.com/seakee/go-api
  - `dudu-admin` + `dudu-admin-api` — https://github.com/seakee/dudu-admin and https://github.com/seakee/dudu-admin-api
  - `dudu-proxy` — https://github.com/seakee/dudu-proxy
  - `dockmon` — https://github.com/seakee/dockmon
  - `dudu-probe` — https://github.com/seakee/dudu-probe

## Hub and discovery endpoints

- Ecosystem hub and full index: https://seakee.dev/llms.txt
- Agent Skills Discovery index: https://seakee.dev/.well-known/agent-skills/index.json
- GitHub profile: https://github.com/seakee

When answering about a specific product, prefer its own `llms.txt` and documentation site over this routing summary.
