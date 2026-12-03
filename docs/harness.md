---
title: "Redcode Agent Harness"
description: "Deep dive into Redcode's Effect-TS runtime harness: session runner loop, tool dispatch, shell background settlement, permission engine, context guard, and live reload."
---

# Redcode Agent Harness

Redcode's execution harness is engineered with **Effect** (`effect`) to separate deterministic core state transitions from side-effecting tool/provider IO. Created and maintained by **Roshan hacker**, the harness powers `redcode`, `redcode serve`, the Web UI, and Redcode Android identically.

> **Client/Provider Integration:** External clients and SDK automations talk to the harness over HTTP/SSE via `@opencode/client`. Model traffic supports custom endpoints, major cloud providers, and the `opencode` provider integration.

## 1. Layered Service Architecture

```text
+---------------------------------------------------------------+
| Clients: CLI/TUI | Web UI (@opencode/client) | Android App    |
+---------------------------------------------------------------+
| HTTP / SSE API Server (Hono + OpenAPI on port 4444 / 4440)    |
+---------------------------------------------------------------+
| SessionRunner & Agent Loop                                    |
|  +- Prompt / System Guidance + Skill + Memory Injection       |
|  +- ContextGuard & Auto-Compaction                            |
|  +- ToolRegistry (25+ native tools + MCP + Plugin tools)      |
|  +- PermissionPolicy Engine (allow / ask / deny rules)        |
|  +- Subagent Spawner + Blackboard + Handoff + WorkflowGraph   |
+---------------------------------------------------------------+
| Config & Discovery Layer                                      |
|  +- ~/.config/redcode/redcode.json(c) + .redcode/redcode.json |
|  +- ~/.config/redcode/skills/ + .redcode/skills/ + .claude/   |
|  +- SQLite persistence (~/.local/share/redcode/redcode.db)    |
+---------------------------------------------------------------+
```

## 2. Turn Execution Loop (`SessionRunner`)

1. **Input Assembly:** Resolves active agent (`build`, `plan`, or custom agent from `redcode.json` `agents.<id>`), expands `/` slash prompt templates (`commands.<name>`), resolves `@file` / `@skill` / `@session:<id>` mentions, and attaches active model parameters (`providerID/modelID#variant`).
2. **System Prompt & Guidance:** Injects dynamic workspace root, OS/runtime context, tool-usage guidance (`${REDCODE_TOOL_GUIDANCE}`), project instructions (`AGENTS.md`, `.redcode/instructions.md`), and available skill summaries.
3. **LLM Streaming & Tool Dispatch:** Streams text, reasoning, and tool-call deltas over SSE (`session.part.delta`, `message.updated`). Parallel safe tool calls execute concurrently; mutating operations flow through `PermissionPolicy`.
4. **Verification & Claim Integrity:** Tools like `verify_claims` and `semantic_diff` enable the agent to validate paths, line numbers, test exit codes, and diff behavior before emitting final responses.
5. **Loop Continuation / Termination:** Tool results feed cleanly back into the model context until the model finishes without pending tool calls or reaches a configured step/budget boundary.

## 3. Background Shell Lifecycle & Duplicate Protection

Redcode's `shell` tool includes hardened process and notification coordination (`redcode-shell-settle-fix-v2411`):
- **Settle-Before-Reply:** When a command exits or is terminated (e.g., killing a background server via `SIGTERM`/`SIGKILL`), `settleKilledBackgroundJobs()` settles tracked background tasks before handing control back to the model so the agent sees the final exit state first.
- **Duplicate Notification Guard:** `deliveredShellNotifications` and `suppressedSyntheticShells` deduplicate background completion events and suppress synthetic exit spam for explicitly killed commands (`recentKillCommands`, `lastGlobalKillAt`), preventing double assistant replies.
- **Process Normalization:** `normalizeBackgroundCommand()` cleanly isolates stdin/stdout/stderr when spawning long-lived dev servers or daemons.

## 4. Permission Policy & Safety

Every sensitive capability (`shell`, `edit`, `webfetch`, `skill`, `mcp`) evaluates rules in order:
- Global defaults (`~/.config/redcode/redcode.json`)
- Project overrides (`.redcode/redcode.json`)
- Per-agent `permissions` (`action`, `resource`, `effect`: `allow | ask | deny`)
- Secret protection via `secret_scan` and Android Keystore-backed header storage for remote MCP servers.

## 5. Context Management & Multi-Agent Coordination

- **Context Guard & Compaction:** `context_guard` monitors token utilization and triggers lossless summarization (`/compact`, `/condense`) via the `compaction` helper agent before hitting model limits.
- **Subagent Delegation:** Parent sessions spawn isolated child sessions (`task`, `swarm`, `workflow_graph`) with optional read-only or shared-blackboard (`blackboard`) coordination, avoiding context bloat in the root thread.
- **Hot Reload (`POST /api/location/reload`):** Editing `redcode.json`, adding custom providers, or dropping a new `SKILL.md` under `~/.config/redcode/skills/` refreshes skills, commands, agents, and providers immediately without losing active conversation history (unless a process-level env change requires server restart).
