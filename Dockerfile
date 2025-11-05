# ---------- Stage 1: Builder ----------
FROM node:20-alpine AS builder

LABEL maintainer="Janvi Patel <jppatel48@myseneca.ca>"
LABEL description="Fragments UI - build stage"

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build the frontend with Parcel
RUN npm run build

# ---------- Stage 2: Production ----------
FROM nginx:stable-alpine

LABEL maintainer="Janvi Patel <jppatel48@myseneca.ca>"
LABEL description="Fragments UI - production stage"

# Copy built static files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Optional: SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
