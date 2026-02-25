# Prueba Backend

API RESTful construida con NestJS, PostgreSQL y TypeORM para la gestión de productos.

## Instalación y configuración

1. Clona el repositorio y entra a la carpeta `prueba-backend`.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura el archivo `.env` con los datos de tu base de datos PostgreSQL (ver `.env.example`).
4. Crea la base de datos y la tabla ejecutando el script SQL proporcionado en el proyecto.

## Ejecución

Para desarrollo:

```bash
npm run start
```

Para producción:

```bash
npm run start
```

## Endpoints CRUD de productos

- `GET    /productos` - Listar todos los productos
- `GET    /productos/:id` - Obtener un producto por ID
- `POST   /productos` - Crear un producto
- `PUT    /productos/:id` - Actualizar un producto
- `DELETE /productos/:id` - Eliminar un producto

### Ejemplo de payload para crear producto

```json
{
  "nombre": "Producto de prueba",
  "precio": 99.99,
  "stock": 10
}
```

## Pruebas unitarias

Para ejecutar pruebas unitarias:

```bash
npm run test
```

## Estructura de la entidad Producto

- `id` (UUID, PK)
- `nombre` (string)
- `precio` (decimal)
- `stock` (entero)

## Seguridad y buenas prácticas

- Validaciones con DTOs y class-validator.
- Manejo de excepciones personalizado.
- Variables de entorno con `.env` y `@nestjs/config`.

## Debug y desarrollo

- Puedes debuggear la app en VS Code con la configuración incluida en `.vscode/launch.json`.
- El puerto por defecto es 3000 (puedes cambiarlo en main.ts o .env).

## Despliegue en AWS (opcional)

Consulta el archivo `README_AWS.md` para instrucciones sobre despliegue en AWS ECS + RDS y manejo de secretos.

## Script base de datos

- Crear la base de datos
  CREATE DATABASE productos_db;

- Crear la tabla productos
  CREATE TABLE productos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  stock INTEGER NOT NULL
  );
