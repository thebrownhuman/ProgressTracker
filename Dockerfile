# ── Stage 1: Build React frontend ──
FROM node:20-alpine AS frontend
WORKDIR /app/client
COPY client/package.json client/package-lock.json* ./
RUN npm install
COPY client/ ./
RUN npm run build

# ── Stage 2: Production server ──
FROM node:20-alpine
WORKDIR /app

# Copy server
COPY server/package.json server/package-lock.json* ./server/
RUN cd server && npm install --production

COPY server/ ./server/

# Copy React build
COPY --from=frontend /app/client/build ./client/build

# Data directory (mount as volume for persistence)
RUN mkdir -p /app/data

# Copy default logins if not mounted
COPY data/logins.json /app/data/logins.json

EXPOSE 4000

WORKDIR /app/server
CMD ["node", "index.js"]
