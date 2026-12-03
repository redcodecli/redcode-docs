---
title: "Intro"
description: "Install Redcode (created by Roshan hacker), the open source coding agent, as a CLI, Android app, headless server, or Web UI, then connect a model provider."
---

**Redcode** is an open-source autonomous AI coding agent created by **Roshan hacker**. It is available as a native terminal CLI (`redcode`), an HTTP/SSE background server (`redcode serve`), a Web interface, and a full Android app (`Redcode-Agent`) with a bundled Ubuntu ARM64 sandbox.

> **Architecture & Compatibility:** Redcode is an independent coding agent platform built by Roshan hacker. Clients use the `@opencode/client` SDK for typed HTTP/SSE transport, and Redcode includes support for connecting the `opencode` provider integration alongside OpenAI, Anthropic, Google Gemini, OpenRouter, custom endpoints, and local models.

## CLI

Install Redcode CLI globally on Linux ARM64:

```bash
# npm
npm install -g redcode-cli

# bun
bun install -g redcode-cli
```

Or download a standalone binary release from GitHub (`redcode-linux-arm64.tar.gz` and `redcode-linux-arm64-musl.tar.gz` with `SHA256SUMS`):

- **Linux ARM64 (glibc / musl):** [Latest Redcode CLI Releases](https://github.com/redcodecli/redcodecli/releases/latest)

Start the TUI in your workspace, or run headlessly:

```bash
redcode
redcode serve --port 4444 --hostname 127.0.0.1
```

## Android (`Redcode-Agent`)

Run the full Redcode runtime directly on your Android phone with Ubuntu 24.04.5 ARM64 bundled on-device (port `4440`), unified one-tap App + CLI updates, Custom Provider `+` discovery, clean Agents management, and Claude-style `.zip` skill imports:

- **Signed Android APK:** [Latest Redcode-Agent Releases](https://github.com/redcodecli/Redcode-Agent/releases/latest)
- See the [Android Guide](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/android.md) for runtime layout and synced paths.

## Web

Access the Redcode Web UI directly from `redcode serve` or pair a browser session with `redcode pair`:

```bash
redcode pair
```

---

## Connect Providers

Redcode supports built-in providers (such as OpenAI, Anthropic, Google, OpenRouter, Groq, DeepSeek, and the `opencode` provider integration) plus **Custom Providers** (OpenAI-compatible & Anthropic-compatible endpoints with live `/models` auto-fetch).

- Connect via `/connect` in the CLI/TUI, configure `"providers"` in [`redcode.json`](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/config.md), or use **Settings → Providers → `+` → Custom Provider** in Redcode Android.
- See [Providers](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/providers.md) for full configuration options.

## Customize & Extend

- [Features Overview](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/features.md): All 25+ tools, 13 built-in agents, and 19+ `/` slash workflows.
- [Agent Harness](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/harness.md): Effect service runtime, shell background job settlement, `context_guard`, and live hot-reload.
- [Redcode Config](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/config.md): `~/.config/redcode/redcode.json(c)` and `.redcode/redcode.json(c)`.
- [Agents](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/agents.md), [Skills (`SKILL.md` / `.zip`)](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/skills.md), [Commands](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/commands.md), and [MCP Servers](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/mcp-servers.md).
