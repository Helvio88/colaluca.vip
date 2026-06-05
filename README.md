# colaluca.vip

Website for Ricardo Colaluca — Personal Branding & Colorimetria.

## Overview

This is a modern, high-end static website built for Ricardo Colaluca. It is designed to feel premium, fast, and intentional.

The project is fully static and can be deployed to any static host or CDN.

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 with a custom design system
- **Components**: Minimal shadcn/ui set (button, card, tooltip, sonner)
- **Routing**: Wouter
- **Animations**: Framer Motion
- **Icons**: Lucide React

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

The output is generated in `out/` (static files ready for nginx).

### Preview Production Build

```bash
pnpm preview
```

### Type Checking

```bash
pnpm check
```

## Analytics (Plausible)

Plausible is embedded in `client/index.html` (Helv proxy) and copied into `out/index.html` on build. Client-side route changes (Wouter) send extra pageviews via `PlausibleAnalytics`.

## Deployment

Build the site with `pnpm build`. The `out/` directory contains the production bundle.

### Nginx (Docker)

Mount the build output and SPA config into the official nginx image:

```bash
pnpm build
docker run -p 8080:80 \
  -v "$(pwd)/out:/usr/share/nginx/html:ro" \
  -v "$(pwd)/nginx/default.conf:/etc/nginx/conf.d/default.conf:ro" \
  nginx:alpine
```

`nginx/default.conf` enables SPA fallback for Wouter (`try_files … /index.html`).

## Project Structure

```
.
├── client/                 # Application source
│   ├── public/images/      # Static assets
│   └── src/
│       ├── components/     # UI components
│       ├── pages/          # Page components
│       └── ...
├── nginx/                  # Nginx config for serving out/ (SPA fallback)
├── out/                    # Production build output (generated)
├── shared/                 # Shared constants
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
- The site uses client-side routing (Wouter). Configure SPA fallback on your host.
- The current theme is fixed to light mode.
- The bundle is intentionally kept lean — many heavy shadcn/ui components were removed.

## License

MIT — see the [LICENSE](LICENSE) file.