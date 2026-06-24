# 🚀 ShipFast GitHub Action

**Deploy any project to production with one command.**

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-ShipFast%20Deploy-purple)](https://github.com/marketplace/actions/shipfast-deploy)

## Usage

```yaml
- name: Deploy to Production
  uses: xiaohou2503687-design/shipfast-action@v1
  with:
    platform: vercel
    project-dir: .
    build-command: npm run build
```

## Supported Platforms

| Platform | `platform` value |
|----------|-----------------|
| Vercel | `vercel` |
| Netlify | `netlify` |
| Railway | `railway` |
| Cloudflare Pages | `cloudflare` |
| Render | `render` |
| Fly.io | `fly` |

## Inputs

| Input | Required | Default | Description |
|-------|----------|---------|-------------|
| `platform` | No | `vercel` | Deployment target |
| `project-dir` | No | `.` | Project directory |
| `build-command` | No | `""` | Build command before deploy |
| `env-file` | No | `""` | Path to .env file |
| `auto-confirm` | No | `true` | Skip prompts |

## Full Example

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: xiaohou2503687-design/shipfast-action@v1
        with:
          platform: vercel
          build-command: npm run build
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## Links

- 🏠 [ShipFast Landing Page](https://xiaohou2503687-design.github.io/shipfast-oss)
- 📦 [ShipFast CLI](https://github.com/xiaohou2503687-design/shipfast)
- 💰 [Founder Pass — $14 lifetime all 6 tools](https://xiaohou2503687-design.github.io/shipfast-oss/founder.html)