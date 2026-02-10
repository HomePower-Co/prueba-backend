# Cómo inicializar el proyecto

## Requisitos

- Node.js 18 o superior
- npm
- Docker y Docker Compose (para ejecutar PostgreSQL en local)

## Pasos

1. **Instalar dependencias**

   ```bash
   npm install
   ```

2. **Levantar PostgreSQL**

   Desde la raíz del proyecto ejecuta:

   ```bash
   docker-compose up -d
   ```

   Se inicia un contenedor con PostgreSQL 16. Usuario, contraseña y nombre de base de datos se leen del archivo `.env` (`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`). El puerto es `5432`.

3. **Configurar el entorno**

   Crea un archivo `.env` en la raíz del proyecto (o copia `.env.example` si existe) con al menos:

   ```
   PORT=3000
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=tu_contraseña
   POSTGRES_DB=productos_db2
   DATABASE_URL="postgresql://postgres:tu_contraseña@localhost:5432/productos_db2?schema=public"
   ```

   Docker Compose usa las variables `POSTGRES_*`; la aplicación usa `DATABASE_URL`. Mantén usuario, contraseña y nombre de base de datos coherentes entre ambas.

4. **Inicializar la base de datos**

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

   `migrate deploy` aplica las migraciones existentes. Para una base de datos de desarrollo nueva puedes usar `npx prisma migrate dev` en su lugar.

5. **Ejecutar la aplicación**

   En modo desarrollo (con recarga):

   ```bash
   npm run start:dev
   ```

   La API queda disponible en el puerto indicado en `PORT` (por defecto 3000). El CRUD de productos está en `http://localhost:3000/productos`.

## Opcional

- **Pruebas:** `npm test` (unitarias), `npm run test:e2e` (e2e). Para CI, `DATABASE_URL` debe apuntar a una instancia de Postgres en ejecución (por ejemplo la del Docker Compose).
- **Lint:** `npm run lint`
