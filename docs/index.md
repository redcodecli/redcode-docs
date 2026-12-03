---
title: "Redcode"
description: "Redcode is the autonomous AI coding agent CLI, server, web app, and Android IDE created by Roshan hacker."
---

# Redcode

**Redcode** is a full-stack autonomous coding agent ecosystem built and maintained by **Roshan hacker**. It ships as a native terminal CLI (`redcode`), an HTTP/SSE background agent server (`redcode serve`, default port `4444`), a browser Web UI, and an Android mobile workspace (`Redcode-Agent`) with a bundled Ubuntu 24.04.5 ARM64 sandbox.

> **Architecture Note:** Redcode is an independent coding agent platform created by Roshan hacker. Under the hood, Redcode uses the `@opencode/client` library for HTTP/SSE client transport and includes compatibility for the `opencode` provider integration alongside OpenAI, Anthropic, Google, OpenRouter, and custom API endpoints.

## Install Redcode CLI

```bash
# npm (global CLI)
npm install -g redcode-cli

# Launch interactive terminal UI
redcode

# Start the HTTP/SSE background server (default port 4444)
redcode serve --port 4444 --hostname 127.0.0.1
```

Linux ARM64 release archives (`redcode-linux-arm64.tar.gz` and `redcode-linux-arm64-musl.tar.gz`) with `SHA256SUMS` are published on [`redcodecli/redcodecli/releases`](https://github.com/redcodecli/redcodecli/releases/latest).

## Install Redcode Android

Download the signed APK from [`redcodecli/Redcode-Agent/releases`](https://github.com/redcodecli/Redcode-Agent/releases/latest). Redcode Android runs the native `redcode` CLI inside an on-device proot Ubuntu 24.04.5 ARM64 runtime (`127.0.0.1:4440`) and includes one-tap unified updates for both the APK and the `redcode` CLI binary.

## Core Paths (Synced Across CLI & Android)

| Purpose | Global Path | Project Path |
| --- | --- | --- |
| Primary config | `~/.config/redcode/redcode.json` (or `.jsonc`) | `.redcode/redcode.json` or `./redcode.json` |
| CLI preferences | `~/.config/redcode/cli.json` | — |
| Custom skills | `~/.config/redcode/skills/<slug>/SKILL.md` | `.redcode/skills/<slug>/SKILL.md` |
| Compatible skills | `~/.claude/skills/<slug>/SKILL.md` | `.claude/skills/<slug>/SKILL.md` |
| Database & logs | `~/.local/share/redcode/redcode.db`, `log/redcode.log` | — |

## Key Documentation

- [**Features Guide (`features.md`)**](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/features.md): Tools, specialized subagents, slash commands, custom providers, and skills.
- [**Agent Harness (`harness.md`)**](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/harness.md): How Redcode's Effect runtime, turn loop, shell settlement, context guard, and permission engine work.
- [**Android Guide (`android.md`)**](https://raw.githubusercontent.com/redcodecli/redcode-docs/main/docs/android.md): Proot sandbox paths, unified App + CLI updates, Custom Provider setup, and `.zip` skill uploads.
