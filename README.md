# colaluca.vip

Website for Ricardo Colaluca — Personal Branding & Colorimetria.

## Overview

This is a modern, high-end static website built for Ricardo Colaluca. It is designed to feel premium, fast, and intentional.

The project is fully static and ships via Docker.

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 with a custom design system
- **Components**: Minimal shadcn/ui set (button, card, tooltip, sonner)
- **Routing**: Wouter
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Docker (multi-stage build serving with Nginx)

## Getting Started

### Local Development

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

The site will be available at `http://localhost:3000`.

### Building for Production

```bash
pnpm build
```

The output is generated in `dist/public/`.

### Type Checking

```bash
pnpm check
```

## Docker Deployment

A production-ready multi-stage `Dockerfile` is included.

### Build the image

```bash
docker build -t colaluca-vip .
```

### Run locally

```bash
docker run -p 8080:80 colaluca-vip
```

### Production Recommendations

- Run the container on port 80 internally.
- Place it behind a reverse proxy that handles HTTPS and domain routing.
- The included `nginx/default.conf` provides:
  - Proper SPA fallback routing
  - Long-term caching for hashed assets
  - Gzip compression
  - Basic security headers

## Project Structure

```
.
├── client/                 # Application source
│   ├── public/images/      # Static assets
│   └── src/
│       ├── components/     # UI components
│       ├── pages/          # Page components
│       └── ...
├── nginx/                  # Nginx configuration (used by Docker)
├── shared/                 # Shared constants
├── Dockerfile
├── package.json
└── vite.config.ts
```

## Scripts

| Command        | Description                          |
|----------------|--------------------------------------|
| `pnpm dev`     | Start development server             |
| `pnpm build`   | Build for production                 |
| `pnpm preview` | Preview the production build locally |
| `pnpm check`   | Run TypeScript type checking         |
| `pnpm format`  | Format code with Prettier            |

## Notes

- All images live in `client/public/images/`.
- The site uses client-side routing (Wouter). The Nginx config handles fallback correctly.
- The current theme is fixed to light mode.
- The bundle is intentionally kept lean — many heavy shadcn/ui components were removed.

## License

MIT — see the [LICENSE](LICENSE) file.
