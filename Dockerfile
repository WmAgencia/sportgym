FROM node:22-bookworm-slim
WORKDIR /app
COPY . .
RUN mkdir -p /app/data && chown -R node:node /app
USER node
ENV NODE_ENV=production PORT=4173
EXPOSE 4173
CMD ["node","server.js"]
