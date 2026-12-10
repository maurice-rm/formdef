# Build from the repository root: docker build -f apps/docs/Dockerfile --build-arg DOCS_URL=https://… .
FROM node:24-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS builder

ARG DOCS_URL
ENV DOCS_URL=${DOCS_URL}
ENV TURBO_TELEMETRY_DISABLED=1

WORKDIR /app
RUN corepack enable pnpm

COPY . .
RUN --mount=type=cache,id=pnpm,target=/var/cache/pnpm \
  pnpm install --frozen-lockfile --store-dir /var/cache/pnpm --filter @formdef/docs...
RUN pnpm turbo run build --filter=@formdef/docs

FROM nginxinc/nginx-unprivileged:1.29-alpine@sha256:0c79d56aee561a1d81c63f00eee5fb5fe29279560cdc55e91425133104c7fbe6 AS runner

COPY apps/docs/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/apps/docs/out /usr/share/nginx/html
