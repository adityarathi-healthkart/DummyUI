# ---------- Stage 1: build the app ----------
    FROM node:22-bookworm-slim AS builder
    WORKDIR /app
    
    # Copy the dependency lists and install everything
    COPY package.json package-lock.json ./
    RUN npm ci
    
    # Copy the rest of the project
    COPY . .
    
    # Values used while building
    ARG VITE_PROXY_SERVER_PREFIX=api
    ARG VITE_API_BASE_URL
    
    # Build the app, then remove dev dependencies
    RUN npm run build && npm prune --omit=dev
    
    # ---------- Stage 2: run the app ----------
    FROM node:22-bookworm-slim
    WORKDIR /app
    
    # Accept a port during the build (default: 3000)
    ARG PORT=80
    ARG VITE_API_BASE_URL

    # Values available while the app runs
    ENV NODE_ENV=production
    ENV PORT=$PORT
    ENV VITE_PROXY_SERVER_PREFIX=api
    ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
    
    # Bring over only what's needed from stage 1
    COPY --from=builder /app/package.json ./
    COPY --from=builder /app/node_modules ./node_modules
    COPY --from=builder /app/dist ./dist
    COPY --from=builder /app/server ./server
    COPY --from=builder /app/.env.production ./.env.production
    
    # Run as a normal user, not root
    USER node
    
    # A label showing the app's port
    EXPOSE $PORT
    
    # Start the app
    CMD ["npm", "run", "start"]