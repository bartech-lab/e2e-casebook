# syntax=docker/dockerfile:1
# Yarn for the processor of the computer that builds. A newer version needs its own two addresses and checksums here.
FROM node:24-slim AS yarn-amd64
ADD --checksum=sha256:b2e3144884f33e20c25a7ecb8eabebe584ec3f7fed76166e9cc6753053524819 https://github.com/yarnpkg/zpm/releases/download/v6.0.0-rc.25/yarn-x86_64-unknown-linux-musl.zip /yarn.zip

FROM node:24-slim AS yarn-arm64
ADD --checksum=sha256:9edca5ff6c64a3f15c17d4f0bfc1293cd34de8cc70666a5ac6906e55cf3b09c9 https://github.com/yarnpkg/zpm/releases/download/v6.0.0-rc.25/yarn-aarch64-unknown-linux-musl.zip /yarn.zip

FROM yarn-${TARGETARCH} AS build
# Yarn needs the certificates of the system, which the slim image does not have.
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates
# Yarn is the first file of the archive. gunzip unpacks only that one, and says so with exit code 2.
RUN gunzip < /yarn.zip > /usr/local/bin/yarn || [ $? = 2 ]; chmod +x /usr/local/bin/yarn
WORKDIR /app
COPY package.json yarn.lock .yarnrc.yml ./
RUN grep -q "\"yarn@$(yarn --version)\"" package.json && yarn install --immutable
COPY . .
RUN yarn build && yarn workspaces focus --production

FROM node:24-slim
ENV NODE_ENV=production
WORKDIR /app
COPY package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY server ./server
COPY --from=build /app/dist/web ./dist/web
USER node
EXPOSE 3000
HEALTHCHECK --interval=2s --timeout=2s --retries=15 \
  CMD ["node", "-e", "fetch('http://localhost:3000/api/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "server/main.ts"]
