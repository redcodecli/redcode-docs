import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Redcode',
  description: 'Documentation for Redcode CLI, Agent Harness, Tools, Skills, Providers, and Redcode Android — created by Roshan hacker.',
  base: '/redcode-docs/',
  appearance: false,
  cleanUrls: false,
  ignoreDeadLinks: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/redcode-docs/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#090b10' }],
    ['script', {}, `(() => {
      const m = window.matchMedia('(prefers-color-scheme: dark)');
      const apply = () => document.documentElement.classList.toggle('dark', m.matches);
      apply();
      m.addEventListener('change', apply);
    })();`],
  ],
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark-dimmed',
    },
  },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Redcode',
    nav: [],
    outline: {
      level: [2, 3],
      label: 'On this page',
    },
    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Overview', link: '/index' },
          { text: 'Features', link: '/features' },
          { text: 'Agent Harness', link: '/harness' },
          { text: 'Android App', link: '/android' },
          { text: 'Troubleshooting', link: '/troubleshooting' },
        ],
      },
      {
        text: 'Configuration & Capabilities',
        items: [
          { text: 'Config (redcode.json)', link: '/config' },
          { text: 'Providers', link: '/providers' },
          { text: 'Models', link: '/models' },
          { text: 'Agents', link: '/agents' },
          { text: 'Tools', link: '/tools' },
          { text: 'Commands', link: '/commands' },
          { text: 'Skills', link: '/skills' },
          { text: 'MCP Servers', link: '/mcp-servers' },
          { text: 'Permissions', link: '/permissions' },
          { text: 'Instructions (AGENTS.md)', link: '/instructions' },
          { text: 'References', link: '/references' },
          { text: 'Compaction', link: '/compaction' },
          { text: 'Snapshots', link: '/snapshots' },
          { text: 'Formatters', link: '/formatters' },
          { text: 'Themes', link: '/themes' },
          { text: 'Network & Proxy', link: '/network' },
          { text: 'Plugins', link: '/plugins' },
          { text: 'Policies', link: '/policies' },
          { text: 'Enterprise', link: '/enterprise' },
        ],
      },
      {
        text: 'CLI & Interfaces',
        items: [
          { text: 'CLI Overview', link: '/cli/index' },
          { text: 'CLI Settings (cli.json)', link: '/cli/config' },
          { text: 'TUI', link: '/cli/tui' },
          { text: 'Web & Serve', link: '/cli/web' },
          { text: 'Keybinds', link: '/cli/keybinds' },
          { text: 'CLI Commands', link: '/cli/commands' },
          { text: 'CLI Providers', link: '/cli/providers' },
          { text: 'CLI Plugins', link: '/cli/plugins' },
          { text: 'CLI Theme', link: '/cli/theme' },
          { text: 'ACP Protocol', link: '/cli/acp' },
        ],
      },
      {
        text: 'API, SDK & Plugins',
        items: [
          { text: 'HTTP API', link: '/api' },
          { text: 'Client SDK', link: '/build/client/index' },
          { text: 'Client Effect SDK', link: '/build/client/effect' },
          { text: 'Embedded SDK', link: '/build/sdk/index' },
          { text: 'Effect SDK', link: '/build/sdk/effect' },
          { text: 'Cloudflare SDK', link: '/build/sdk/cloudflare' },
          { text: 'Plugin Authoring', link: '/build/plugins/index' },
          { text: 'Server Plugins', link: '/build/plugins/server' },
          { text: 'CLI Plugins', link: '/build/plugins/cli' },
          { text: 'GUI Plugins', link: '/build/plugins/gui/index' },
          { text: 'Plugin RPC', link: '/build/plugins/rpc' },
        ],
      },
      {
        text: 'Console & Harnesses',
        collapsed: true,
        items: [
          { text: 'Console Overview', link: '/console/index' },
          { text: 'Console Providers', link: '/console/providers' },
          { text: 'Console Models', link: '/console/models' },
          { text: 'Redcode Go', link: '/console/go' },
          { text: 'Harnesses Overview', link: '/console/harnesses/index' },
          { text: 'Console API', link: '/console/api/index' },
        ],
      },
    ],
    docFooter: {
      prev: 'Previous page',
      next: 'Next page',
    },
  },
})
