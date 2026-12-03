---
title: "Console intro"
description: "Redcode Console is an optional service that adds team workspaces, model inference, budgets, policies, and hosted web search."
---

The [Redcode Console](https://opencode.ai/console) is an optional service that provides additional benefits to
using Redcode, on your own or as a team.

- [Workspaces](https://redcodecli.github.io/redcode-docs/console/workspaces.md) for sharing access with your [team](https://redcodecli.github.io/redcode-docs/console/members.md)
- [Inference](https://redcodecli.github.io/redcode-docs/console/models.md) for both proprietary and open source models
- [Providers](https://redcodecli.github.io/redcode-docs/console/providers.md) for connecting your own provider accounts through the Console gateway
- Usage tracking and [budget](https://redcodecli.github.io/redcode-docs/console/budgets.md) controls
- Deploy team-wide policies to control Redcode behavior
- [Web search](https://redcodecli.github.io/redcode-docs/console/websearch.md)
- [Harnesses](https://redcodecli.github.io/redcode-docs/console/harnesses/index.md) for using Console models from Claude Code, Codex, and other agents
- [Redcode Go, Go Plus, and Go Teams](https://redcodecli.github.io/redcode-docs/console/go.md), $10, $40, and $20/member monthly subscriptions for open source model access

## Get started

You don't need a team to use the Console. Every account starts with a **Personal** workspace where you are the only
member.

1. Sign in to the [Console](https://opencode.ai/console).
2. Subscribe to [Go](https://redcodecli.github.io/redcode-docs/console/go.md), add [credits](https://redcodecli.github.io/redcode-docs/console/billing.md#add-credits), or connect a [provider](https://redcodecli.github.io/redcode-docs/console/providers.md).
3. Run `/connect` in Redcode and choose the workspace.
4. Optionally, [invite](https://redcodecli.github.io/redcode-docs/console/members.md#invite-members) your team.

```text
/connect
```

## Policies

Providers and Tools rules from the Policies page apply to every Redcode client
connected to the workspace. They are delivered as [policy](https://redcodecli.github.io/redcode-docs/policies.md#console)
statements that outrank the member's user and project configuration and take effect
within about a minute. Managed preferences and the system configuration file still
outrank the workspace; see [precedence](https://redcodecli.github.io/redcode-docs/policies.md#precedence).
