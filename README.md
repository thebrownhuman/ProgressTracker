# Backend Roadmap Tracker

Self-hosted progress tracker for learning backend engineering.
Multi-user, file-based auth, auto-syncs to server every 5 seconds.

## Quick Start (Docker)

```bash
# 1. Clone / copy this folder to your server
# 2. Edit users in data/logins.json
# 3. Build and run
docker compose up -d --build

# App is now running at http://your-server-ip:4000
```

## How It Works

```
┌─────────────────────────────────────────────┐
│  Browser (progress.shivansh.in)             │
│  ┌─────────┐   ┌──────────┐                │
│  │ Login   │──▶│ Roadmap  │──▶ Auto-sync   │
│  │ Screen  │   │ Tracker  │   every 5s     │
│  └─────────┘   └──────────┘                │
└──────────────────────┬──────────────────────┘
                       │ POST /api/progress/:user
                       ▼
┌─────────────────────────────────────────────┐
│  Docker Container (port 4000)               │
│  ┌──────────────┐   ┌─────────────────────┐ │
│  │ Express API  │   │ React Build (static)│ │
│  └──────┬───────┘   └─────────────────────┘ │
│         │                                   │
│         ▼                                   │
│  /app/data/ (mounted volume)                │
│  ├── logins.json                            │
│  ├── shivansh_progress.json   ◀── auto-created │
│  └── divansh_progress.json    ◀── auto-created │
└─────────────────────────────────────────────┘
```

## Managing Users

Edit `data/logins.json` on your server:

```json
{
  "users": [
    { "username": "shivansh", "password": "your-password", "displayName": "Shivansh" },
    { "username": "divansh", "password": "your-password", "displayName": "Divansh" }
  ]
}
```

**To add a new user:** Just append to the array. No restart needed — the file is read on every login.

## Cloudflare Tunnel Setup

To expose as `progress.shivansh.in`:

```bash
# Install cloudflared on your server
curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o /usr/local/bin/cloudflared
chmod +x /usr/local/bin/cloudflared

# Login and create tunnel
cloudflared tunnel login
cloudflared tunnel create roadmap

# Configure tunnel
cat > ~/.cloudflared/config.yml << EOF
tunnel: <TUNNEL_ID>
credentials-file: /root/.cloudflared/<TUNNEL_ID>.json
ingress:
  - hostname: progress.shivansh.in
    service: http://localhost:4000
  - service: http_status:404
EOF

# Add CNAME in Cloudflare DNS:
# progress.shivansh.in -> <TUNNEL_ID>.cfargotunnel.com

# Run tunnel
cloudflared tunnel run roadmap
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | Authenticate user |
| GET | `/api/progress/:username` | Get user's progress |
| POST | `/api/progress/:username` | Save progress (auto-sync) |
| POST | `/api/import/:username` | Import progress from file |
| DELETE | `/api/progress/:username` | Reset user progress |
| GET | `/api/export/:username` | Download progress file |

## Features

- **Login screen** — clean, minimal, username + password
- **Per-user progress** — each user gets their own `{username}_progress.json` on the server
- **Auto-sync** — every 5 seconds after any checkbox change, syncs to server
- **Import/Export** — export your progress to a file, import from another user's file
- **Collapsible phases & sections** — expand/collapse all with one click
- **Progress bars** — global, per-phase, per-section
- **Project descriptions** — each build module has a description of what you're building and why
- **No database needed** — everything is JSON files on disk
- **Docker ready** — one command to deploy

## Local Development

```bash
# Terminal 1: Start backend
cd server && npm install && npm run dev

# Terminal 2: Start React dev server
cd client && npm install && npm start
# Opens http://localhost:3000, proxies API to :4000
```
