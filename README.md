# PlieX — AI Choreography Generator

PlieX is an AI-powered choreography generator built for TikTok and Instagram Reels creators. Describe a vibe, pick your style, duration, difficulty, and BPM — and get a full step-by-step routine plus an AI-generated pose preview.

## Tech Stack

- **Next.js 14** (App Router, server components where appropriate)
- **React 18**
- **Tailwind CSS** (custom brand tokens, no component libraries)
- **OpenAI**
  - `gpt-4o-mini` for choreography generation (JSON output)
  - `dall-e-2` for the pose preview image
- **ESLint + Prettier** preconfigured

## Getting Started

```bash
git clone <your-fork-url> pliex
cd pliex
npm install
cp .env.local.example .env.local
# then add your OpenAI API key inside .env.local
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to use the app.

## Environment Variables

| Variable         | Required | Description                                                                        |
| ---------------- | -------- | ---------------------------------------------------------------------------------- |
| `OPENAI_API_KEY` | Yes      | Server-side OpenAI key. Used by `/api/generate`. **Never** exposed to the client.  |

## Available Scripts

| Script           | Purpose                                  |
| ---------------- | ---------------------------------------- |
| `npm run dev`    | Start the development server             |
| `npm run build`  | Production build                         |
| `npm run start`  | Start the production server (post-build) |
| `npm run lint`   | Run ESLint                               |
| `npm run format` | Run Prettier across the project          |

## Folder Structure

```
pliex/
├── app/
│   ├── layout.js                  # Root layout, fonts, metadata
│   ├── page.js                    # Landing page
│   ├── globals.css                # Global styles + font variables
│   ├── generate/
│   │   └── page.js                # Generator page (client component)
│   └── api/
│       └── generate/
│           └── route.js           # POST handler — OpenAI calls
├── components/
│   ├── Navbar.jsx                 # Logo + nav link
│   ├── StickFigures.jsx           # SVG pose illustrations
│   ├── MoveCard.jsx               # Single move display card
│   ├── ControlPanel.jsx           # All user inputs
│   └── OutputPanel.jsx            # Renders routine + image
├── lib/
│   └── openai.js                  # OpenAI client singleton
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── .env.local.example
└── README.md
```

## How Generation Works

1. The user submits the form on `/generate`. The client posts JSON to `/api/generate`.
2. The route validates the payload, then runs two OpenAI calls in parallel via `Promise.allSettled`:
   - `gpt-4o-mini` returns the routine as strict JSON (`response_format: json_object`).
   - `dall-e-2` returns a 256×256 minimal stick-figure preview.
3. If the image call fails, `previewImageUrl` is set to `null` and the request still succeeds — the UI shows a fallback `StickFigures` SVG.
4. If the choreography call fails or returns malformed JSON, the route returns a generic 500 error. Raw OpenAI errors are logged server-side only.

## Brand & Design

| Token             | Value     |
| ----------------- | --------- |
| `pink-brand`      | `#c4408c` |
| `purple-brand`    | `#7c3aed` |
| `blush`           | `#fdf6fb` |
| `blush-border`    | `#e8d0e4` |
| `muted-text`      | `#7a5570` |
| `dark-text`       | `#1a0a12` |

- Headings: **Playfair Display**
- Body & UI: **DM Sans**
- Rounded corners: `rounded-2xl` everywhere
- Brand gradient: `linear-gradient(135deg, #c4408c 0%, #7c3aed 100%)`

## License

© 2025 PlieX — Built for creators.
