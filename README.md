# 📝 Prueba Técnica - Desarrollador Backend Semi-Senior

## ⚠️ Antes de comenzar

Por favor, **lee toda la prueba completa antes de empezar**. El tiempo estimado para completarla es de **2-3 horas**, pero puedes tomar hasta **24 horas** para entregarla. La entrega se realiza a través de un **Pull Request (PR)** en este repositorio.

## 🔥 Instrucciones Generales

1. **Haz un fork** de este repositorio en tu cuenta de GitHub.
2. Crea una nueva rama con tu nombre o un identificador único:
   ```bash
   git checkout -b tu-nombre
   ```
3. Desarrolla tu solución en la rama creada.
4. Una vez finalizado, sube tus cambios a tu repositorio y abre un **Pull Request (PR)** hacia este repositorio.
5. **Asegúrate de incluir una breve descripción en el PR** explicando tu enfoque y decisiones técnicas.
6. Puedes usar **IA o cualquier recurso** que consideres necesario, pero ten en cuenta que podrías ser requerido para sustentar tu solución.

## 📌 Requerimientos

### 1️⃣ Implementación de API en NestJS

- Crea un servicio en **NestJS** que exponga endpoints para manejar entidades en **PostgreSQL** usando el ORM de tu preferencia (TypeORM o Prisma).
- Debe incluir CRUD para una entidad llamada `Productos` con los siguientes campos:
  - `id` (UUID, PK)
  - `nombre` (string)
  - `precio` (decimal)
  - `stock` (entero)

### 2️⃣ Seguridad y Buenas Prácticas

- Implementa **validaciones** con DTOs en los endpoints.
- Manejo adecuado de **excepciones**.
- Configuración de variables de entorno con `.env`.

### 3️⃣ Pruebas Unitarias

- Escribe pruebas unitarias para al menos un servicio usando **Jest**.

### 4️⃣ Conocimientos en AWS (Opcional, suma puntos)

- Describe cómo desplegarías esta API en **AWS ECS + RDS**.
- Explica brevemente cómo manejarías secretos con **AWS Secrets Manager**.
- Opcionalmente, agrega un pequeño **Terraform** para crear el RDS.

### 5️⃣ CI/CD con GitHub Actions y Terraform (Opcional, suma puntos)

- Crea un workflow en **GitHub Actions** para ejecutar pruebas automáticamente en cada `push` o `PR`.
- Opcionalmente, agrega un paso en el pipeline para desplegar la API en AWS usando **Terraform**.

## ⏳ Tiempo Estimado

Queremos que tengas el tiempo suficiente para hacerlo bien, pero sin presionarte demasiado. Lo ideal es que puedas completarlo en unas **2-3 horas**, pero puedes tomar hasta **24 horas** para entregarlo.

## 📬 Entrega

- Haz un **Pull Request** con tu código.
- Asegúrate de que los endpoints sean funcionales.
- Si tienes comentarios o explicaciones, agrégalas en el `README.md` de tu fork.

---

¡Buena suerte y esperamos ver tu solución! 🚀

---

## 🚀 Cómo Ejecutar el Proyecto

### Prerrequisitos

- **Node.js** 24+ (o Docker)
- **pnpm** (gestor de paquetes)
- **Docker** y **Docker Compose** (recomendado)
- **Git**

### Opción 1: Ejecutar con Docker (Recomendado)

#### Desarrollo (con hot-reload)

```bash
# 1. Instalar modulos de node
pnpm i

# 2. Levantar servicios de desarrollo
docker compose -f docker-compose.dev.yml up -d

# 3. Ver logs
docker compose -f docker-compose.dev.yml logs -f app

# 4. La API estará disponible en:
# - API: http://localhost:3000
# - Adminer (DB Admin): http://localhost:8080
```

**Credenciales Adminer:**

- Sistema: PostgreSQL
- Servidor: postgres
- Usuario: postgres
- Contraseña: postgres
- Base de datos: homepower_products

#### Producción

```bash
# 1. Levantar servicios de producción
docker compose up -d

# 2. Ver logs
docker compose logs -f app

# 3. La API estará disponible en http://localhost:3000
```

#### Comandos Útiles

```bash
# Detener servicios
docker compose -f docker-compose.dev.yml down

# Reconstruir imagen
docker compose -f docker-compose.dev.yml up -d --build

# Ver logs de un servicio específico
docker compose -f docker-compose.dev.yml logs -f app

# Acceder a la base de datos con psql
docker compose -f docker-compose.dev.yml exec postgres psql -U postgres -d homepower_products
```

### Opción 2: Ejecutar Localmente (sin Docker)

```bash
# 1. Instalar dependencias
pnpm install

# 2. Levantar PostgreSQL (debes tenerlo instalado)
# Crear base de datos: homepower_products

# 3. Configurar variables de entorno
cp .env.development .env
# Editar .env con tus credenciales de PostgreSQL

# 4. Ejecutar en modo desarrollo
pnpm run start:dev

# 5. Ejecutar tests
pnpm test

# 6. Ejecutar tests con cobertura
pnpm run test:cov
```

### Verificar Instalación

```bash
# Health check
curl http://localhost:3000

# Debería retornar: "HomePower-Co"
```

---

## 📮 Probar la API con Postman

### Importar Colección

1. Abre **Postman**
2. Click en **Import**
3. Selecciona el archivo `HomePower-Products-API.postman_collection.json` en la raíz del proyecto
4. La colección se importará con todas las requests y tests automatizados

### Variables de Colección

La colección incluye estas variables (ya configuradas):

- **`base_url`**: `http://localhost:3000` (URL base de la API)
- **`product_id`**: Se auto-genera al crear un producto

### Requests Disponibles

La colección incluye **10 requests**:

#### CRUD Básico

1. **Health Check** - Verifica que la API funciona
2. **Crear Producto** - Crea un nuevo producto (auto-guarda el ID)
3. **Obtener Todos los Productos** - Lista todos los productos
4. **Obtener Producto por ID** - Obtiene un producto específico
5. **Actualizar Producto** - Actualiza campos de un producto
6. **Eliminar Producto** - Elimina un producto

#### Validaciones y Errores

7. **Validación: Nombre Vacío** - Prueba validación de nombre
8. **Validación: Precio Negativo** - Prueba validación de precio
9. **Validación: Stock Negativo** - Prueba validación de stock
10. **Error: UUID Inválido** - Prueba manejo de UUID inválido

### Tests Automatizados

Cada request incluye **tests automáticos** que se ejecutan después de la respuesta:

- Validación de status code (200, 201, 204, 400, 404)
- Validación de estructura de respuesta
- Validación de tipos de datos
- Auto-guardado de variables (como `product_id`)

Para ver los resultados de los tests:

1. Ejecuta una request
2. Ve a la pestaña **Test Results** en la parte inferior

### Ejecutar Toda la Colección

1. Click derecho en la colección **HomePower Products API**
2. Selecciona **Run collection**
3. Click en **Run HomePower Products API**
4. Verás los resultados de todos los tests

### Cambiar Entorno (Producción/Desarrollo)

Para cambiar entre desarrollo y producción, edita la variable `base_url`:

- **Desarrollo**: `http://localhost:3000`
- **Producción con Docker**: `http://localhost:3000`
- **Producción en AWS**: `https://tu-alb-url.com`

## 🧪 Ejecutar Tests

```bash
# Tests unitarios
docker compose exec app pnpm test
pnpm test

# Tests con cobertura
docker compose exec app pnpm run test:cov
pnpm run test:cov

# Tests en modo watch
docker compose exec app pnpm run test:watch
pnpm run test:watch
```
