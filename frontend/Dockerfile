# --- Stage 1: Build the React Application ---
FROM node:22-alpine

WORKDIR /srv/app

# Copy dependency manifests first for layer caching
COPY package*.json ./
RUN npm install

# Copy rest of the project source
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]