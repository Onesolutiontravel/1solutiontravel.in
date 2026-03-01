# ==========================================
# 1solutiontravel Backend - Production Image
# ==========================================
# Node 20 Alpine = smallest stable LTS (~50MB base)
# Single-stage: no compile step needed for plain JS

FROM node:20-alpine AS production

# --- Security: add tini for proper PID 1 signal handling ---
RUN apk add --no-cache tini

# --- Set working directory ---
WORKDIR /app

# --- Copy dependency manifests first (layer caching) ---
COPY package.json package-lock.json ./

# --- Install production dependencies only ---
# --omit=dev  => skips nodemon, prettier
# --ignore-scripts => prevents malicious postinstall scripts
# npm ci => reproducible installs from lock file
RUN npm ci --omit=dev --ignore-scripts && \
   npm cache clean --force

# --- Copy application source ---
COPY . .

# --- Switch to non-root user (security best practice) ---
# node:alpine already ships a 'node' user (uid=1000)
USER node

# --- Runtime configuration ---
ENV NODE_ENV=production
EXPOSE 3000

# --- Health check (Docker-native) ---
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
   CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/health || exit 1

# --- Use tini as init process for proper signal forwarding ---
ENTRYPOINT ["/sbin/tini", "--"]

# --- Start the application ---
CMD ["node", "server.js"]
