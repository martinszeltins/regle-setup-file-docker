FROM nginx:1.29.4-trixie

ENV NODE_OPTIONS=--max-old-space-size=8048
ENV NODE_MAJOR=24

RUN apt-get update && apt-get install -y --no-install-recommends bash grep vim nano mc git ca-certificates curl gnupg \
    && mkdir -p /etc/apt/keyrings \
    && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg \
    && echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_$NODE_MAJOR.x nodistro main" > /etc/apt/sources.list.d/nodesource.list \
    && apt-get update && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/* \
    && npm install -g pnpm

WORKDIR /app

RUN pnpm config set store-dir /.pnpm-store \
    && mkdir -p /.pnpm-store && chmod 777 /.pnpm-store \
    && chmod -R 777 /var/cache/nginx /etc/nginx/conf.d \
    && touch /var/run/nginx.pid \
    && chmod 777 /var/run/nginx.pid

COPY --chmod=755 ./docker/entrypoint.sh /

ENTRYPOINT ["/entrypoint.sh"]
