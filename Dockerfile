# ============================================
# Stage 1: Build the Vite application
# ============================================
FROM node:20-slim AS builder

WORKDIR /app

# Enable corepack for pnpm
RUN corepack enable

# Copy dependency files first (better layer caching)
COPY pnpm-lock.yaml package.json ./

# Install dependencies (frozen for reproducibility)
RUN pnpm install --frozen-lockfile

# Copy the rest of the source
COPY . .

# Build the static site
RUN pnpm build

# ============================================
# Stage 2: Serve with Nginx (very small image)
# ============================================
FROM nginx:alpine

# Remove default nginx config
RUN rm -rf /etc/nginx/conf.d/default.conf

# Copy our custom nginx config
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Copy built files from builder stage
COPY --from=builder /app/dist/public /usr/share/nginx/html

EXPOSE 80

# Healthcheck (optional but useful)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

# Run nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
