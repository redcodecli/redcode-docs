---
title: "Intro"
description: "Install Redcode (created by Roshan hacker), the open source coding agent, as a CLI, Android app, headless server, or Web UI, then connect a model provider."
---

**Redcode** (`v2.4.17`) is an open-source autonomous AI coding agent created by **Roshan hacker**. It is available as a native terminal CLI (`redcode`), an HTTP/SSE background server (`redcode serve`), a Web interface, and a full Android app (`Redcode-Agent`) with a bundled Ubuntu ARM64 sandbox.

> **Architecture & Compatibility:** Redcode is an independent coding agent platform built by Roshan hacker. Clients use the `@opencode/client` SDK for typed HTTP/SSE transport, and Redcode includes support for connecting the `opencode` provider integration alongside OpenAI, Anthropic, Google Gemini, OpenRouter, custom endpoints, and local models.

## CLI

Install Redcode CLI globally on Linux ARM64:

```bash
# npm
npm install -g redcode-cli

# bun
bun install -g redcode-cli
```

Supported targets include Linux ARM64 (`glibc` and `musl`) and Android (`aarch64`).

- **Linux ARM64 (glibc / musl):** Install via `npm install -g redcode-cli` or `bun install -g redcode-cli`.

Start the TUI in your workspace, or run headlessly:

```bash
redcode
redcode serve --port 4444 --hostname 127.0.0.1
```

## Android (`Redcode-Agent`)

Run the full Redcode runtime directly on your Android phone with Ubuntu 24.04.5 ARM64 bundled on-device (port `4440`), unified one-tap App + CLI updates, Custom Provider `+` discovery, clean Agents management, and Claude-style `.zip` skill imports:

- **Android App:** Built-in on-device updater keeps both Android and CLI updated from Settings → Check for Updates.
- See the [Android Guide](/android) for runtime layout and synced paths.

## Web

Access the Redcode Web UI directly from `redcode serve` or pair a browser session with `redcode pair`:

```bash
redcode pair
```

---

## Connect Providers

Redcode supports built-in providers (such as OpenAI, Anthropic, Google, OpenRouter, Groq, DeepSeek, and the `opencode` provider integration) plus **Custom Providers** (OpenAI-compatible & Anthropic-compatible endpoints with live `/models` auto-fetch).

- Connect via `/connect` in the CLI/TUI, configure `"providers"` in [`redcode.json`](/config), or use **Settings → Providers → `+` → Custom Provider** in Redcode Android.
- See [Providers](/providers) for full configuration options.

## Customize & Extend

- [Features Overview](/features): **Chat** (`websearch`-only), `build`/`plan` modes, 16 built-in skills, 25+ tools, 14 built-in agents, and 19+ `/` slash workflows.
- [Agent Harness](/harness): Effect service runtime, shell background job settlement, `context_guard`, and live hot-reload.
- [Redcode Config](/config): `~/.config/redcode/redcode.json(c)` and `.redcode/redcode.json(c)`.
- [Agents](/agents), [Skills (`SKILL.md` / `.zip`)](/skills), [Commands](/commands), and [MCP Servers](/mcp-servers).
