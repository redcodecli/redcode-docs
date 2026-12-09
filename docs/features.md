---
title: "Redcode Features"
description: "Complete reference of Redcode's built-in tools, specialized agents, slash commands, skills system, and multi-client architecture."
---

# Redcode Features

Created by **Roshan hacker**, Redcode extends standard code-assistant workflows with a deep suite of engineering, security, testing, verification, and multi-agent coordination tools.

> **Compatibility Note:** Redcode uses `@opencode/client` for typed client communication and supports the `opencode` provider integration alongside custom OpenAI-compatible and Anthropic-compatible endpoints.

## 1. Built-in Engineering & Intelligence Tools

### Core Workspace & Web Tools
- `shell` — Execute shell commands and manage background processes with duplicate-notification suppression, settle-before-reply lifecycle guarantees, and clean kill tracking.
- `read`, `write`, `edit`, `apply_patch` — Fast, line-indexed file reads and verified surgical edits.
- `glob`, `grep` — High-speed file discovery and regex content search.
- `webfetch`, `websearch` — Live web page fetching and web search retrieval.
- `skill` — Dynamic on-demand loading of `SKILL.md` workflow bundles (`~/.config/redcode/skills/` and `.redcode/skills/`).
- `task`, `question`, `todo` — Structured user clarification, subagent delegation, and task tracking.

### Code Intelligence & Repository Tools
- `lsp` — Language Server Protocol diagnostics, definitions, references, and symbol inspection.
- `ast_search` — Structural AST pattern matching across source files.
- `codebase_search` — Multi-signal semantic and lexical repository search.
- `memory` — Cross-session persistent workspace memory notes.
- `dep_graph` — Static dependency graph & blast-radius analysis.
- `refactor` — Multi-file symbol rename & safe AST refactor helper.
- `repo_map`, `repo_pack` — Concise symbol maps and token-budgeted context packing.
- `git_intel` — Blame, commit history heuristics, hotspot churn, and diff attribution.
- `secret_scan` — Pre-commit / workspace secret & credential scanner.
- `db_intel` — Database schema and SQL query inspection.
- `test_mutate`, `perf_bench` — Mutation-testing heuristics and reproducible benchmark harness.

### Security, Verification & Multi-Agent Hyper/SDK Tools
- `taint_trace` — Source-to-sink dataflow taint tracing for security audits.
- `fuzz_probe` — Automated edge-case and boundary-input fuzz generator.
- `blackboard` — Shared key/value coordination state across parallel subagents.
- `causal_trace` — Root-cause failure chain reconstruction.
- `semantic_diff` — Behavioral diff analysis beyond raw text lines.
- `verify_claims` — Evidence-backed claim verifier checking cited paths, symbols, and outputs.
- `workflow_graph` — DAG execution planner for staged agent pipelines.
- `handoff` — Clean structured context transfer between agents or sessions.
- `agent_eval` — Trajectory and output evaluator with pass/fail rubrics.
- `context_guard` — Token budget monitor and smart context pruning/condensation.
- `structured_contract` — Schema-enforced JSON/contract output guard.
- `sdk_bridge` — Programmatic SDK automation bridge (`@opencode/client` & headless automation).

## 2. Specialized Built-in Agents

| Agent | Mode | Purpose |
| --- | --- | --- |
| `chat` | Primary | Default conversational & web-research agent restricted strictly to `websearch` (omits `tools` when the model disables tools) while preserving the user's selected model |
| `build` | Primary | Full-capability coding and execution agent |
| `plan` | Primary | Read-first planning & architectural design agent |
| `general` | Subagent | General autonomous multi-step execution worker |
| `explore` | Subagent | Fast read-only codebase reconnaissance |
| `architect` | Subagent | System design, API contracts, and modular boundaries |
| `reviewer` | Subagent | Deep code review for correctness, edge cases, and regressions |
| `debugger` | Subagent | Root-cause failure isolation, reproduction, and log triage |
| `tester` | Subagent | Test generation, coverage gap discovery, and verification |
| `critic` | Subagent | Adversarial plan/patch challenger using `verify_claims` |
| `swarm` | Subagent | Parallel task sharding with `blackboard` coordination |
| `strategist` | Subagent | Multi-path solution exploration (Tree-of-Thought) |
| `tournament` | Subagent | Competing implementation evaluation and winner selection |
| `coordinator` | Subagent | Multi-agent DAG & `handoff` orchestrator |

## 3. Built-in `/` Slash Commands

### Engineering & Multi-Agent Prompt Workflows
- `/init` — Inspect project structure and generate `AGENTS.md` / `.redcode/redcode.json`.
- `/review` — Run structured diff and regression code review.
- `/architect` — Design system architecture before coding.
- `/debug` — Diagnose failing builds, crashes, or flaky tests.
- `/test` — Generate and verify comprehensive unit/integration tests.
- `/security` — Audit code paths, secrets, and auth boundaries.
- `/swarm` — Fan out independent workstreams in parallel.
- `/issue` — Triage a bug/feature end-to-end from reproduction to fix.
- `/critic` — Adversarial review checking assumptions and edge cases.
- `/perf` — Profile latency, allocations, and hot loops.
- `/compete` — Pit competing approaches head-to-head and synthesize the best fix.
- `/tot` — Tree-of-Thought exploration for tricky architectural problems.
- `/pentest` — Security penetration audit (`taint_trace` + `secret_scan`).
- `/fuzz` — Boundary and property-based fuzz testing (`fuzz_probe`).
- `/trace` — End-to-end execution and causal failure tracing (`causal_trace`).
- `/graph` — Plan and run a dependency-aware `workflow_graph`.
- `/eval` — Grade implementations and agent outputs with `agent_eval`.
- `/condense` — Summarize and prune long session context using `context_guard`.
- `/handoff` — Generate a clean handoff summary for the next agent or session.

### Session & Model Controls
`/model`, `/agent`, `/connect`, `/reload`, `/mcp`, `/new`, `/undo`, `/redo`, `/compact`, `/fork`, `/export`, `/rename`.

## 4. Extensibility & Synced Ecosystem
- **Custom Model Providers:** Add any OpenAI-compatible (`/v1/chat/completions`) or Anthropic-compatible endpoint with live `/models` discovery right from CLI config or Redcode Android Settings → Providers (`+`).
- **Built-in Claude Code Skills (`v2.4.16+`):** Includes 16 pre-bundled skills (`batch`, `code-review`, `consolidate-memory`, `dataviz`, `debug`, `deep-research`, `file-reading`, `frontend-design`, `init`, `pdf-reading`, `run`, `security-review`, `ship`, `simplify`, `skill-creator`, `verify`) loaded cleanly on demand.
- **Claude-Compatible User Skills:** Drop `SKILL.md` directories or upload `.zip`/`.skill` bundles directly to `~/.config/redcode/skills/` (or `.redcode/skills/` / `.claude/skills/`).
- **MCP Servers:** Local stdio and remote Streamable HTTP / SSE MCP servers with OAuth or Android Keystore-encrypted headers.
