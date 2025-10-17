FROM node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
COPY prisma ./prisma
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY . .

RUN pnpm run prisma:generate

RUN pnpm run build

EXPOSE 3000
CMD ["pnpm", "start"]
