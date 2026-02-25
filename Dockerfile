# --- ETAPA 1: Builder (Compilación) ---
FROM node:20-alpine AS builder

# Directorio de trabajo
WORKDIR /usr/src/app

# Copiamos archivos de dependencias
# Esto se hace primero para que Docker cachee el 'npm ci'
COPY package*.json ./

# Instalamos todas las dependencias (incluyendo las de desarrollo para el build)
RUN npm ci

# Copiamos el resto del código (El .dockerignore evitará que se suba node_modules local)
COPY . .

# Generamos la carpeta /dist
RUN npm run build

# --- ETAPA 2: Production (Imagen final ligera) ---
FROM node:20-alpine AS production

# Definimos el entorno
ENV NODE_ENV=production

WORKDIR /usr/src/app

# Copiamos los archivos de dependencias nuevamente para instalar solo lo necesario
COPY package*.json ./

# Instalamos SOLO dependencias de producción y limpiamos caché
RUN npm ci --only=production && npm cache clean --force

# Traemos la carpeta compilada de la etapa anterior
COPY --from=builder /usr/src/app/dist ./dist

# Seguridad: Usamos el usuario 'node' (no root) que ya trae la imagen de Alpine
USER node

# Exponemos el puerto por defecto de NestJS
EXPOSE 3000

# Comando para arrancar la app
CMD ["node", "dist/main"]