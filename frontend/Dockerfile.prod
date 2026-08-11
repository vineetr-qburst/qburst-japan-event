# --- Stage 1: Build the React Application ---
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency manifests first for layer caching
COPY package*.json ./
RUN npm ci

# Copy rest of the project source
COPY . .

# Inject Vite build args if needed (e.g., LIFF ID, Strapi URL)
ARG VITE_LIFF_ID
ARG VITE_STRAPI_URL
ENV VITE_LIFF_ID=$VITE_LIFF_ID
ENV VITE_STRAPI_URL=$VITE_STRAPI_URL

RUN npm run build

# --- Stage 2: Serve the App using Nginx ---
FROM nginx:alpine

# Remove default static files & default config
RUN rm -rf /usr/share/nginx/html/* /etc/nginx/conf.d/default.conf

# Add custom NGINX configuration for Single Page Applications (SPA)
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
    # Enable LINE LIFF Webview framing \
    add_header X-Frame-Options "ALLOW-FROM https://access.line.me/"; \
    add_header Access-Control-Allow-Origin "*"; \
}' > /etc/nginx/conf.d/default.conf

# Copy compiled assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]