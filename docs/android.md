---
title: "Redcode Android App"
description: "Guide to Redcode-Agent for Android: on-device Ubuntu 24.04.5 ARM64 runtime, synced paths, unified updates, custom providers, clean agents UI, and skill ZIP uploads."
---

# Redcode Android App (`Redcode-Agent`)

**Redcode Android** (by **Roshan hacker**, repo `redcodecli/Redcode-Agent`) bundles the complete Redcode CLI (`v2.4.18+`) engine directly on your phone inside an isolated **Ubuntu 24.04.5 ARM64 proot runtime**. No external PC is required.

> **Compatibility Note:** Redcode Android communicates with the local or remote Redcode server over HTTP/SSE (`@opencode/client`-compatible wire API) and supports connecting the `opencode` provider as well as custom OpenAI/Anthropic-compatible providers.

## On-Device Runtime & Synced Paths

When Redcode Android initializes, it extracts Ubuntu 24.04.5 ARM64 into `<app-filesDir>/ubuntu-rootfs/` and starts:

```bash
/usr/local/bin/redcode serve --hostname 127.0.0.1 --port 4440
```

Because `HOME=/root` inside the runtime, Android UI editors and the CLI share the **exact same files**:

| Feature | Path inside proot Ubuntu | Android host mirror |
| --- | --- | --- |
| Primary config | `/root/.config/redcode/redcode.json` | `<filesDir>/ubuntu-rootfs/root/.config/redcode/redcode.json` |
| Global skills | `/root/.config/redcode/skills/<slug>/SKILL.md` | `<filesDir>/ubuntu-rootfs/root/.config/redcode/skills/<slug>/SKILL.md` |
| Project skills | `<project>/.redcode/skills/<slug>/SKILL.md` | Accessible directly inside `/root` or `/sdcard` |
| CLI binary | `/usr/local/bin/redcode` (plus compatibility symlink `opencode -> redcode`) | `<filesDir>/ubuntu-rootfs/usr/local/bin/redcode` |

Legacy `~/.config/opencode` directories are automatically migrated or respected safely without losing existing configurations.

## Key Mobile Features

1. **Unified One-Tap Updater (App + CLI) & Upgrade Self-Healing:**
   - Located in **Settings → Updates (Check for Updates)**.
   - Simultaneously checks `redcodecli/Redcode-Agent` for newer APK builds AND `redcodecli/redcodecli` for newer `redcode-linux-arm64.tar.gz` CLI binaries.
   - Verifies SHA-256 digests (`SHA256SUMS`), atomically swaps `/usr/local/bin/redcode`, restarts the local server if updated, or launches the signed Android APK installer — works seamlessly even when only the App OR only the CLI has an update.
   - Preserves `/root` workspace & config across APK upgrades while automatically repairing/starting `127.0.0.1:4440` before connecting when an earlier app update swapped runtime binaries.

2. **Custom Model Providers & Auto-Fetch Latest Models:**
   - Open **Settings → Providers → `+` → Add Custom Provider**.
   - Enter Provider Name/ID, Base URL (`https://.../v1`), Protocol (OpenAI Compatible / Anthropic Compatible), and API Key.
   - Tap **Fetch Latest Models** (or Save & Fetch) to query `<baseUrl>/models`, populate the newest available models automatically into `redcode.json`, and hot-reload immediately.

3. **Custom Skills Manager & Claude-Style `.zip` Upload:**
   - Open **Settings → Skills**.
   - **Create Skill** manually (Name, Description, Markdown Instructions) or tap **Upload `.zip` / `.skill` / `SKILL.md`** to import Claude-compatible skill archives directly into `/root/.config/redcode/skills/<slug>/` with path-traversal protection and instant `/reload`.

4. **Clean Agents & Focused `/` Slash Commands:**
   - **Settings → Agents** uses clean, compact cards matching Redcode Web UI.
   - Typing `/` in the chat composer prioritizes actionable coding & multi-agent workflow commands (`/init`, `/review`, `/architect`, `/debug`, `/test`, `/security`, `/swarm`, `/critic`, `/compete`, `/tot`, `/pentest`, `/fuzz`, `/trace`, `/graph`, `/eval`, `/condense`, `/handoff`, `/model`, `/agent`, `/compact`, `/new`) without flooding `/` with noisy app settings rows.
