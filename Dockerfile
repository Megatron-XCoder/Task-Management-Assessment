FROM node:20-slim

WORKDIR /app

# Enable Corepack for pnpm
RUN corepack enable

COPY package.json pnpm-lock.yaml* ./

RUN pnpm install

COPY . .

# Disable telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# Build the application
RUN pnpm build

EXPOSE 3000

CMD ["pnpm", "start"]
