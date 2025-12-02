# Etapa 1: Dependencias
FROM node:24-alpine AS dependencies

WORKDIR /app

# Instalar pnpm globalmente
RUN npm install -g pnpm

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalar todas las dependencias
RUN pnpm install --frozen-lockfile

# Etapa 2: Desarrollo (con hot-reload)
FROM node:24-alpine AS development

WORKDIR /app

# Instalar pnpm
RUN npm install -g pnpm

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalar todas las dependencias (incluyendo dev)
RUN pnpm install --frozen-lockfile

# El código fuente se montará como volumen
# No copiar código aquí para permitir hot-reload

EXPOSE 3000

CMD ["pnpm", "run", "start:dev"]

# Etapa 3: Builder
FROM node:24-alpine AS builder

WORKDIR /app

# Instalar pnpm
RUN npm install -g pnpm

# Copiar dependencias instaladas
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/package.json ./package.json

# Copiar código fuente
COPY . .

# Construir la aplicación
RUN pnpm run build

# Etapa 4: Dependencias de producción
FROM node:24-alpine AS production-dependencies

WORKDIR /app

# Instalar pnpm
RUN npm install -g pnpm

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalar solo dependencias de producción
RUN pnpm install --prod --frozen-lockfile --ignore-scripts

# Etapa 5: Producción (imagen final optimizada)
FROM node:24-alpine AS production

WORKDIR /app

# Crear usuario no-root para seguridad
RUN addgroup -g 1001 -S nodejs && \
  adduser -S nestjs -u 1001

# Copiar dependencias de producción
COPY --from=production-dependencies --chown=nestjs:nodejs /app/node_modules ./node_modules

# Copiar código compilado
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/package.json ./

# Cambiar a usuario no-root
USER nestjs

# Exponer puerto
EXPOSE 3000

# Variables de entorno por defecto (pueden ser sobrescritas)
ENV NODE_ENV=production
ENV PORT=3000

# Comando para ejecutar la aplicación
CMD ["node", "dist/main"]
