# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app/jhelper-client

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Serve Stage
FROM node:20-alpine

WORKDIR /app/jhelper-client

RUN npm install -g serve

COPY --from=builder /app/jhelper-client/dist ./dist

EXPOSE 3001
CMD ["serve", "-s", "dist", "-l", "3001"]
