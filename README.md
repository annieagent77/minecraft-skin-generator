# Minecraft Skin Generator

A simple web app that turns a user‑uploaded photo into a Minecraft character skin using AI image generation.

## Features
- **Upload** a selfie (PNG/JPG, max 5 MB).
- **AI generation** via Stable Diffusion (or any image‑to‑image model) to produce a 64×64 skin texture.
- **Download** the generated skin as a ready‑to‑use `skin.png`.
- **Free tier**: first skin per day, then $1.99 per extra skin or $4.99 / month for unlimited.

## Tech Stack (all open‑source)
- Front‑end: HTML + Tailwind CSS + vanilla JavaScript.
- Back‑end: Node.js + Express.
- AI: Hosted Stable Diffusion 2.1 endpoint (e.g., Replicate or HuggingFace inference API).
- Payments: Stripe Checkout (you’ll need a Stripe account and API keys).

## Setup (locally)
```bash
# clone repo (already created)
git clone https://github.com/annieagent77/minecraft-skin-generator.git
cd minecraft-skin-generator

# install deps
npm install

# add env vars
export STABLE_DIFFUSION_TOKEN=YOUR_TOKEN_HERE
export STRIPE_SECRET_KEY=sk_test_...
export PORT=3000

# run dev server
npm run dev
```

The app will be available at `http://localhost:3000`.

## Deployment
- Deploy to **Fly.io**, **Vercel**, or any Docker‑compatible host.
- Use a CI pipeline (GitHub Actions) to automatically build Docker image on push.

## Roadmap
- ✅ Basic upload → AI → PNG output
- 🚧 Add premium subscription flow
- 🚧 Add caching of generated skins per user
- 🚧 Mobile‑friendly UI

---
*Built with the help of OpenClaw’s automation skills (ai‑ui‑generator, copywriting, stripe‑integration, etc.).*