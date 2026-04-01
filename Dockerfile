FROM node:24.13.1-bookworm AS base

COPY . /app
WORKDIR /app

FROM base AS prod-deps
ENV NODE_ENV=production
RUN npm ci --prod --frozen-lockfile

FROM base AS build
RUN npm ci --frozen-lockfile
RUN npm run build

FROM nginx:1.29.7-trixie AS runner
WORKDIR /app

COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /var/www/out

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:80 || exit 1
